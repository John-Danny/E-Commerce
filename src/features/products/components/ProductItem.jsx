import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";

const ProductItem = ({ product }) => {
  return (
    <div className="w-full border border-border rounded-2xl p-4 flex flex-col justify-between gap-4">
      <div className="w-full h-100 bg-surface-gray rounded-sm overflow-hidden">
        <img
          src={product.image}
          alt=""
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="flex flex-col gap pb-6 border-b border-border">
        <span className="text-caption text-primary font-bold">
          {product.category}
        </span>
        <h3 className="text-tag-line font-bold">{product.title}</h3>
        <span>{product.price}$</span>
      </div>
      <div className="flex items-center justify-between">
        <Button>Thêm vào giỏ</Button>
        <Link
          to={`/products/${product.id}`}
          className="text-caption text-primary hover:text-primary-focus hover:underline"
        >
          Chi tiết
        </Link>
      </div>
    </div>
  );
};

export default ProductItem;
