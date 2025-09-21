import { useApp } from "../context/AppContextObject";

export default function Cart() {
  const { state, dispatch, formatPrice } = useApp();

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <aside className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      {state.cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <>
          {state.cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between mb-4"
            >
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm">
                  {item.year} • {item.size}
                </p>
                <p className="text-sm">{formatPrice(item.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: { id: item.id, quantity: item.quantity - 1 },
                    })
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: { id: item.id, quantity: item.quantity + 1 },
                    })
                  }
                  disabled={item.quantity >= 10}
                >
                  +
                </button>
              </div>
              <button
                onClick={() =>
                  dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                }
              >
                ✕
              </button>
            </div>
          ))}

          <div className="border-t pt-4 mt-4">
            <p className="font-semibold">Total: {formatPrice(total)}</p>
          </div>
        </>
      )}

      <button
        onClick={() => dispatch({ type: "CLEAR_CART" })}
        className="mt-4 w-full bg-red-500 text-white py-2 rounded"
      >
        Clear Cart
      </button>
    </aside>
  );
}
