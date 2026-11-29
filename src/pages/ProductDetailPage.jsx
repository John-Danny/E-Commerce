import ProductDetail from "@/features/products/components/ProductDetail";
import ProductList from "@/features/products/components/ProductList";
import { NavLink } from "react-router-dom";

const ProductDetailPage = () => {
  const getNavPageHeaderCss = ({ isActive }) => {
    return isActive ? "text-[#000] cursor-text" : "hover:text-primary";
  };
  return (
    <div>
      <section>
        <div className="max-w-350 mx-auto p-4">
          {/* Page Header */}
          <div className="flex gap-2 text-ink-muted-48 my-4 mb-8">
            <NavLink to="/" end className={getNavPageHeaderCss}>
              Trang chủ
            </NavLink>
            <span>/</span>
            <NavLink to="/products" end className={getNavPageHeaderCss}>
              Sản phẩm
            </NavLink>
            <span>/</span>
            <NavLink to="/products/1" className={getNavPageHeaderCss}>
              LUMI T-Shirt Jean
            </NavLink>
          </div>

          {/* Product Detail */}
          <ProductDetail />

          {/* Related products */}
          <div className="w-full mt-12 mb-12">
            <h2 className="text-display-md font-bold mb-2 ">
              Có thể bạn cũng thích
            </h2>
            <ProductList />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
