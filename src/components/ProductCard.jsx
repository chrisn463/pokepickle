export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {product.name}
        </h2>

        <p className="text-gray-600">
          {product.category}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-lg font-semibold">
            ${product.price}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}