export async function fetchProducts() {
  return [
    {
      id: 1,
      name: 'Hoodie',
      price: 39.99,
      image: 'https://picsum.photos/300',
      category: 'Clothing',
      stock: 10,
    },
    {
      id: 2,
      name: 'Mug',
      price: 14.99,
      image: 'https://picsum.photos/301',
      category: 'Accessories',
      stock: 5,
    },
  ]
}