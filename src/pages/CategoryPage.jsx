import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { category, subcategory } = useParams();

  const filtered = products.filter(
    (p) =>
      p.category.toLowerCase().replace(/\s+/g, "-") === category &&
      p.subcategory.toLowerCase().replace(/\s+/g, "-") === subcategory
  );

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">
        {subcategory.toUpperCase()} - {category.toUpperCase()}
      </h2>
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p>Không có sản phẩm nào.</p>
      )}
    </div>
  );
}
