const products = [
  { id: 1, name: "Avocado", category: "fruit", price: 200, stock: 120, rating: 4.6 },
  { id: 2, name: "Mango", category: "fruit", price: 300, stock: 0, rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600, stock: 300, rating: 4.1 },
  { id: 4, name: "Beans", category: "grain", price: 1200, stock: 80, rating: 4.4 },
  { id: 5, name: "Tomato", category: "vegetable", price: 800, stock: 45, rating: 3.9 },
  { id: 6, name: "Banana", category: "fruit", price: 150, stock: 200, rating: 4.2 },
  { id: 7, name: "Rice", category: "grain", price: 1500, stock: 0, rating: 4.0 },
  { id: 8, name: "Cabbage", category: "vegetable", price: 400, stock: 60, rating: 3.7 },
]

// 1. Print every product name
console.log("1. Product names:")
products.forEach((product) => console.log(product.name))

// 2. Names in uppercase
const upperNames = products.map((product) => product.name.toUpperCase())
console.log("2. Uppercase names:", upperNames)

// 3. All fruits
const fruits = products.filter((product) => product.category === "fruit")
console.log("3. Fruits:", fruits)

// 4. Out of stock products
const outOfStock = products.filter((product) => product.stock === 0)
console.log("4. Out of stock:", outOfStock)

// 5. Product with id 5
const productFive = products.find((product) => product.id === 5)
console.log("5. Product with id 5:", productFive)

// 6. Index of Beans
const beansIndex = products.findIndex((product) => product.name === "Beans")
console.log("6. Index of Beans:", beansIndex)

// 7. Any product over 1,400 RWF?
const hasExpensive = products.some((product) => product.price > 1400)
console.log("7. Any product over 1,400 RWF:", hasExpensive)

// 8. All ratings above 3.5?
const allRatedWell = products.every((product) => product.rating > 3.5)
console.log("8. All ratings above 3.5:", allRatedWell)

// 9. Total stock
const totalStock = products.reduce((total, product) => total + product.stock, 0)
console.log("9. Total stock:", totalStock)

// 10. Total value of stock
const stockValue = products.reduce((total, product) => total + product.price * product.stock, 0)
console.log("10. Total stock value (RWF):", stockValue)

// 11. Average rating
const ratingSum = products.reduce((total, product) => total + product.rating, 0)
const averageRating = (ratingSum / products.length).toFixed(2)
console.log("11. Average rating:", averageRating)

// 12. Sorted by price, cheapest first
const sortedByPrice = products.toSorted((a, b) => a.price - b.price)
console.log("12. Sorted by price:", sortedByPrice.map((product) => product.name))

// 13. Count of products per category
const categoryCount = products.reduce((counts, product) => {
  counts[product.category] = (counts[product.category] || 0) + 1
  return counts
}, {})
console.log("13. Count per category:", categoryCount)

const groupedByCategory = Object.groupBy(products, (product) => product.category)
console.log("13. Grouped with Object.groupBy:", groupedByCategory)

// 14. In-stock vegetables, A to Z
const vegetableNames = products
  .filter((product) => product.category === "vegetable" && product.stock > 0)
  .map((product) => product.name)
  .toSorted()
  .join(", ")
console.log("14. In-stock vegetables:", vegetableNames)

// 15. Prices with 10% discount
const discounted = products.map((product) => ({
  ...product,
  price: Math.round(product.price * 0.9),
}))
console.log("15. Discounted products:", discounted)
console.log("15. Original first price is unchanged:", products[0].price)

// Challenge: search products by name
function searchProducts(query) {
  return products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  )
}
console.log("Challenge: search 'AN':", searchProducts("AN"))
