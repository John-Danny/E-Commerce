import ProductDetail from "@/features/products/components/ProductDetail";
import ProductList from "@/features/products/components/ProductList";
import { NavLink, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getSingleProduct } from "@/features/products/services/productService";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await getSingleProduct(id);
        setProduct(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const getNavPageHeaderCss = ({ isActive }) => {
    return isActive ? "text-[#000] cursor-text" : "hover:text-primary";
  };

  if (error) {
    <div className="text-body font-bold text-center">{error}</div>;
  }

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
            <NavLink
              to={`/products/${product.id}`}
              className={getNavPageHeaderCss}
            >
              {product.title}
            </NavLink>
          </div>

          {/* Product Detail */}
          <ProductDetail loading={loading} product={product} />

          {/* Related products */}
          <div className="w-full mt-12 mb-12">
            <h2 className="text-display-md font-bold mb-2 ">
              Có thể bạn cũng thích
            </h2>
            {!loading && <ProductList category={product.category} />}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
