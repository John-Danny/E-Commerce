import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { cartApi } from "@/features/cart/services/cartServices.js";

const CartContext = createContext(null);
const GUEST_CART_KEY = "guest_cart";

// Đọc giỏ hàng khách vãng lai từ localStorage
const readGuestCart = () => {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    localStorage.removeItem(GUEST_CART_KEY);
    return [];
  }
};

export function CartProvider({ children }) {
  const { user, isAuthenticated } = useAuth();

  // Khởi tạo từ localStorage nếu đang là khách vãng lai
  const [items, setItems] = useState(() => readGuestCart());
  const [cartId, setCartId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const prevAuthRef = useRef(isAuthenticated);

  // Đồng bộ giỏ hàng khi trạng thái đăng nhập thay đổi
  useEffect(() => {
    // 1. Khi user vừa bấm Đăng xuất (chuyển từ true -> false)
    if (prevAuthRef.current && !isAuthenticated) {
      setItems([]);
      setCartId(null);
    }
    prevAuthRef.current = isAuthenticated;

    // 2. Nếu chưa đăng nhập thì giữ nguyên dữ liệu localStorage
    if (!isAuthenticated || !user?.id) return;

    // 3. Nếu đã đăng nhập -> Tải giỏ hàng từ FakeStoreAPI & gộp với giỏ khách (nếu có)
    let isMounted = true;

    const loadAndMergeUserCart = async () => {
      setIsLoading(true);
      try {
        const [userCarts, allProducts] = await Promise.all([
          cartApi.getUserCarts(user.id),
          cartApi.getAllProducts(),
        ]);

        // Tạo Map tra cứu nhanh sản phẩm theo id
        const productMap = new Map(allProducts.map((p) => [p.id, p]));

        // Lấy giỏ hàng mới nhất của user từ API (nếu có)
        const latestCart =
          Array.isArray(userCarts) && userCarts.length > 0
            ? userCarts[0]
            : null;
        const currentCartId = latestCart?.id || null;

        // Chuyển đổi { productId, quantity } thành object đầy đủ cho UI
        const dbItems = (latestCart?.products || [])
          .map(({ productId, quantity }) => {
            const product = productMap.get(productId);
            if (!product) return null;
            return {
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.image,
              quantity,
            };
          })
          .filter(Boolean);

        // Kiểm tra xem có giỏ hàng tạm của khách vãng lai cần gộp không
        const guestItems = readGuestCart();
        const mergedMap = new Map();

        dbItems.forEach((item) => mergedMap.set(item.id, { ...item }));
        guestItems.forEach((guestItem) => {
          if (mergedMap.has(guestItem.id)) {
            mergedMap.get(guestItem.id).quantity += guestItem.quantity;
          } else {
            mergedMap.set(guestItem.id, { ...guestItem });
          }
        });

        const finalItems = Array.from(mergedMap.values());

        // Nếu có sản phẩm từ giỏ khách được gộp vào -> đẩy lên API và xóa giỏ tạm
        if (guestItems.length > 0) {
          const payload = {
            userId: user.id,
            date: new Date().toISOString().split("T")[0],
            products: finalItems.map((i) => ({
              productId: i.id,
              quantity: i.quantity,
            })),
          };

          if (currentCartId) {
            await cartApi.updateCart(currentCartId, payload);
          } else {
            const created = await cartApi.createCart(payload);
            if (created?.id && isMounted) setCartId(created.id);
          }
          localStorage.removeItem(GUEST_CART_KEY);
        }

        if (isMounted) {
          setCartId(currentCartId);
          setItems(finalItems);
        }
      } catch (error) {
        console.error("Lỗi đồng bộ giỏ hàng:", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadAndMergeUserCart();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user?.id]);

  // Hàm nội bộ: Cập nhật state ngay lập tức + lưu vào localStorage hoặc gọi API
  const persistCart = async (nextItems) => {
    setItems(nextItems);

    // Nhánh 1: Khách vãng lai -> Lưu localStorage
    if (!isAuthenticated || !user?.id) {
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(nextItems));
      return;
    }

    // Nhánh 2: Đã đăng nhập -> Đồng bộ lên FakeStoreAPI
    const payload = {
      userId: user.id,
      date: new Date().toISOString().split("T")[0],
      products: nextItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    };

    try {
      if (cartId) {
        await cartApi.updateCart(cartId, payload);
      } else {
        const created = await cartApi.createCart(payload);
        if (created?.id) setCartId(created.id);
      }
    } catch (error) {
      console.error("Lỗi cập nhật giỏ hàng lên server:", error);
    }
  };

  // 1. Thêm sản phẩm vào giỏ (dùng ở ProductCard & ProductDetailPage)
  const addToCart = (product, quantity = 1) => {
    const existingIndex = items.findIndex((item) => item.id === product.id);
    let nextItems;

    if (existingIndex > -1) {
      nextItems = items.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
    } else {
      nextItems = [
        ...items,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity,
        },
      ];
    }

    persistCart(nextItems);
  };

  // 2. Đổi số lượng trực tiếp (dùng cho nút - / + ở CartPage)
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }

    const nextItems = items.map((item) =>
      item.id === productId ? { ...item, quantity: newQuantity } : item,
    );
    persistCart(nextItems);
  };

  // 3. Xóa 1 sản phẩm khỏi giỏ
  const removeItem = (productId) => {
    const nextItems = items.filter((item) => item.id !== productId);
    persistCart(nextItems);
  };

  // 4. Làm trống giỏ hàng (dùng sau khi đặt hàng thành công ở CheckoutPage)
  const clearCart = () => {
    persistCart([]);
  };

  // Dữ liệu tính toán trực tiếp từ items (không bao giờ bị lệch số)
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        totalPrice,
        isLoading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart phải được dùng bên trong CartProvider");
  }
  return context;
};
