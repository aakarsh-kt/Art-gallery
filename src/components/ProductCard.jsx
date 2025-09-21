import { useApp } from "../context/AppContextObject";

export default function ProductCard({ painting }) {
  const { dispatch, formatPrice } = useApp();

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img
        src={painting.image}
        alt={painting.title}
        className="w-full h-48 object-cover mb-2"
      />
      <h3 className="font-semibold">{painting.title}</h3>
      <p className="text-sm text-gray-500">
        {painting.year} • {painting.size}
      </p>
      {painting.price && (
        <p className="font-bold">{formatPrice(painting.price)}</p>
      )}
      <button
        onClick={() => dispatch({ type: "ADD_TO_CART", payload: painting })}
        className="mt-2 bg-pink-500 text-white py-1 px-3 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
