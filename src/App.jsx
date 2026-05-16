import { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard'
import Navbar from './components/Navbar'
import Cart from './components/Cart'
import { fetchProducts } from './services/sheetsApi'

export default function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function loadProducts() {
      const data = await fetchProducts()
      setProducts(data)
    }

    loadProducts()
  }, [])

  function addToCart(product) {
    setCart(prev => [...prev, product])
  }

  const filteredProducts = products.filter(product =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div>
      <Navbar cartCount={cart.length} />

      <div className="max-w-7xl mx-auto p-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-xl mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  addToCart={addToCart}
                />
              ))}
            </div>
          </div>

          <Cart cart={cart} />
        </div>
      </div>
    </div>
  )
}