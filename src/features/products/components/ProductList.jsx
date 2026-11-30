import { productApi } from "../services/productService";
import ProductItem from "./ProductItem";
import { useState, useEffect } from "react";

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await productApi.get({ category: category });
        setProducts(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <p className="text-display-md font-bold text-center">
        Đang tải dữ liệu ...
      </p>
    );
  } else if (products.length == 0) {
    return (
      <p className="text-display-md font-bold text-center">
        Chưa có dữ liệu products nào!
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 mb-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
