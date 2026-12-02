import { useCart } from "@/contexts/CartContext";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, Navigate } from "react-router-dom";

const PaymentPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const vietnamePrice = totalPrice * 27 * 1000;
  const bankId = import.meta.env.VITE_PAYMENT_BANK_ID;
  const accountNumber = import.meta.env.VITE_PAYMENT_ACCOUNT_NUMBER;
  const accountName = import.meta.env.VITE_PAYMENT_ACCOUNT_NAME;

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="w-full py-20 bg-surface-gray">
      <div className="max-w-300 mx-auto px-4">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <h1 className="text-[clamp(1.5rem,4vw,2rem)] font-semibold">
              Thanh toán đơn hàng
            </h1>
            <span className="text-primary hover:underline">
              <Link to="/">
                <FontAwesomeIcon icon={faArrowLeft} className="mr-1" />
                Quay lại giỏ hàng
              </Link>
            </span>
          </div>
          <div className="self-center bg-canvas p-6 border border-border rounded-lg">
            <img
              src={`https://img.vietqr.io/image/${bankId}-${accountNumber}-compact2.svg?amount=${vietnamePrice}&addInfo=Thanh+toan+don+hang&accountName=${accountName}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
