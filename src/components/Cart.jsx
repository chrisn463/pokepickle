export default function Cart({ cart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  )

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        Shopping Cart
      </h2>

      {cart.map((item, index) => (
        <div
          key={index}
          className="flex justify-between mb-2"
        >
          <span>{item.name}</span>
          <span>${item.price}</span>
        </div>
      ))}

      <div className="border-t pt-4 mt-4 font-bold">
        Total: ${total.toFixed(2)}
      </div>
    </div>
  )
}