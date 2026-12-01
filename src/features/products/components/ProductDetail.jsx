import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import QuantityButton from "@/components/ui/QuantityButton";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

const ProductDetail = ({ loading, product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleClickQuantity = (step) => {
    if (quantity == 1 && step < 0) {
      return;
    }
    setQuantity(quantity + step);
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pb-12 border-b border-border">
      <div className="w-full">
        <div
          className={`w-full ${loading ? "h-90" : ""} p-12 bg-[#eeeeee9a] border border-border rounded-lg`}
        >
          <img
            src={product.image}
            className={`w-full h-full object-cover shadow-xl ${loading ? "hidden" : ""}`}
          />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4">
          {loading && (
            <p className="text-display-md font-bold text-center">
              Đang tải dữ liệu...
            </p>
          )}
          {!loading && (
            <>
              <div>
                <span className="text-caption text-primary font-bold">
                  {product.category}
                </span>
                <h1 className="text-display-md font-bold">{product.title}</h1>
              </div>
              <div>
                <span>
                  <FontAwesomeIcon icon={faStar} />
                </span>
                {Object.hasOwn(product, "rating") && (
                  <span className="mr-4">
                    {product.rating.rate} ({product.rating.count} đánh giá)
                  </span>
                )}

                <span className="px-3 py-1 bg-success-container rounded-xl text-green-800 text-fine-print">
                  còn hàng
                </span>
              </div>
              <p className="text-display-md font-bold">{product.price}$</p>
              <p className="text-ink-muted-80">{product.description}</p>
            </>
          )}
        </div>
        <QuantityButton
          quantity={quantity}
          handleClickQuantity={handleClickQuantity}
        />
        <div className="mt-4 flex gap-4">
          <Button
            onClick={() => {
              addToCart(product, quantity);
            }}
          >
            Thêm vào giỏ hàng
          </Button>
          <Button className="bg-transparent text-primary border border-primary hover:bg-surface-gray">
            <Link to="/payment">Mua ngay</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
