import { useApp } from "../context/AppContextObject";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const { paintings } = useApp();

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Shop</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {paintings.map((p) => (
          <ProductCard key={p.id} painting={p} />
        ))}
      </div>
    </section>
  );
}
