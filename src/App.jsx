import { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import { fetchProducts } from './services/sheetsApi'

export default function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [activePage, setActivePage] = useState('Home')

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
    product.name?.toLowerCase().includes(search.toLowerCase())
  )

  // Updated navigation layout with Events right before Pickleball
  const navItems = ['Home', 'Card Singles', 'Slabs', 'Buylist', 'Events', 'Pickleball']

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      
      {/* HEADER: Stacked vertically to place the high-res banner above the links */}
      <header style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 24px 16px 24px',
        borderBottom: '1px solid #27272a',
        backgroundColor: 'rgba(24, 24, 27, 0.8)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxSizing: 'border-box',
        gap: '14px'
      }}>
        
        {/* ROW 1: Centralized Box for the wide High-Res Banner */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          maxWidth: '720px', 
          boxSizing: 'border-box'
        }}>
          <img 
            src="/logo.png" 
            alt="Undays TCG Logo" 
            style={{ 
              width: '100%',
              height: 'auto',
              maxHeight: '180px',   
              objectFit: 'contain',
              fontSmoothing: 'antialiased'
            }} 
          />
        </div>

        {/* ROW 2: Navigation Links + Cart aligning side-by-side perfectly framed below the logo */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '720px', // Matches width of logo container for clean side alignments
          boxSizing: 'border-box',
          padding: '0 4px'
        }}>
          {/* NAVIGATION TABS */}
          <nav style={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActivePage(item)}
                style={{
                  padding: '8px 16px',
                  fontSize: '14px',
                  fontWeight: 600,
                  borderRadius: '6px',
                  border: activePage === item ? '1px solid #3f3f46' : '1px solid transparent',
                  backgroundColor: activePage === item ? '#27272a' : 'transparent',
                  color: activePage === item ? '#60a5fa' : '#a1a1aa',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* CART COUNTER */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            color: '#d4d4d8',
            backgroundColor: 'rgba(39, 39, 42, 0.8)',
            padding: '6px 14px',
            borderRadius: '9999px',
            border: '1px solid rgba(63, 63, 70, 0.5)',
            flexShrink: 0
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#22c55e' }}></span>
            Cart ({cart.length})
          </div>
        </div>

      </header>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 border-l-4 border-blue-600 pl-4 py-1">
          <h2 className="text-3xl font-extrabold tracking-tight mb-1">{activePage}</h2>
          <p className="text-sm text-zinc-400">
            {activePage === 'Home' && 'Browse featured trading cards and collectibles.'}
            {activePage === 'Card Singles' && 'Shop individual Pokémon, One Piece, and sports cards.'}
            {activePage === 'Slabs' && 'Explore premium graded cards and authenticated slabs.'}
            {activePage === 'Buylist' && 'Sell your cards to Undays TCG for competitive payouts.'}
            {activePage === 'Events' && 'View upcoming tournament brackets, local meetups, and card community nights.'}
            {activePage === 'Pickleball' && 'Explore pickleball gear, paddles, and accessories.'}
          </p>
        </div>

        {/* DYNAMIC CONTENT VIEW */}
        {activePage === 'Card Singles' || activePage === 'Home' || activePage === 'Slabs' ? (
          <div className="space-y-6">
            <div className="max-w-md">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      addToCart={addToCart}
                    />
                  ))}
                  {filteredProducts.length === 0 && (
                    <p className="text-zinc-500 text-sm col-span-full py-8 text-center">
                      No products found matching your search.
                    </p>
                  )}
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <div className="sticky top-56 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
                  <Cart cart={cart} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-dashed border-zinc-800 p-12 rounded-xl text-center bg-zinc-900/20">
            <h3 className="text-lg font-medium text-zinc-300 mb-1">{activePage} Section</h3>
            <p className="text-sm text-zinc-500 max-w-sm mx-auto">
              This section is hooked up to navigation and ready for your inventory data.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}