import CartList from "@/features/cart/components/CartList";
import Button from "@/components/ui/Button";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "@/contexts/CartContext";

const CartPage = () => {
  const { totalPrice } = useCart();
  const navigate = useNavigate();

  const handlePayment = () => {
    navigate("/payment");
  };

  return (
    <div className="my-20 md:py-20">
      <section>
        <div className="max-w-350 mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[2fr_1fr]">
            <div className="flex flex-col gap-4">
              {/* Cart Item */}
              <h1 className="text-display-md font-bold pb-4 ">
                Giỏ hàng của bạn
              </h1>

              <CartList />

              <Link
                to="/products"
                className="pt-4 text-primary hover:underline"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
                Tiếp tục mua sắm
              </Link>
            </div>

            {/* Cart Payment */}
            <div className="mt-4 w-full h-fit p-4 bg-surface-gray rounded-lg border border-border">
              <h2 className="text-tag-line font-bold pb-4 border-b border-border">
                Tóm tắt đơn hàng
              </h2>
              <div className="flex flex-col gap-2 border-b border-[#ccc]">
                <p className="flex items-center justify-between pt-4 text-caption">
                  <span className="font-light">Tổng số lượng</span>
                  <span className="font-bold"> 2 sản phẩm</span>
                </p>
                <p className="flex items-center justify-between pb-4 text-caption">
                  <span className="font-light">Tạm tính</span>
                  <span className="font-bold"> 16.480.000đ</span>
                </p>
              </div>
              <div>
                <p className="flex items-center justify-between py-4 font-bold">
                  <span>Tổng thanh toán</span>
                  <span className="text-tag-line">
                    {" "}
                    {Math.round(totalPrice * 100) / 100}$
                  </span>
                </p>
                <Button onClick={handlePayment} className="w-full">
                  <Link to={"/payment"}>Thanh toán</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CartPage;
