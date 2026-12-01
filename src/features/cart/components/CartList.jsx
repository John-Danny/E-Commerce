import CartItem from "./CartItem";
import { useCart } from "@/contexts/CartContext";

export default function CartList() {
  const { items, isLoading } = useCart();
  if (isLoading) {
    return (
      <div className="text-lead font-bold text-center">
        Đang tải dữ liệu giỏ hàng....
      </div>
    );
  }

  return (
    <div className="flex flex-col border-b border-border">
      {items.length == 0 && (
        <p className="text-lead font-bold text-center">
          Không có sản phảm nào trong giỏ hàng!
        </p>
      )}
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
