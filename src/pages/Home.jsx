import { useApp } from "../context/AppContextObject";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { paintings } = useApp();
  const featured = paintings.filter((p) => p.featured);

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Featured Paintings</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((p) => (
          <ProductCard key={p.id} painting={p} />
        ))}
      </div>
    </section>
  );
}
