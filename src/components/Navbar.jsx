export default function Navbar({ cartCount }) {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        My Store
      </h1>

      <div>
        Cart ({cartCount})
      </div>
    </nav>
  )
}