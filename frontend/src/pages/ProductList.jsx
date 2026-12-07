import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sampleProducts } from '../services/sampleProducts'

function ProductList() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('none')

  let products = sampleProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  if (category !== 'All') {
    products = products.filter((p) => p.category === category)
  }

  if (sort === 'low') {
    products = [...products].sort((a, b) => a.price - b.price)
  } else if (sort === 'high') {
    products = [...products].sort((a, b) => b.price - a.price)
  }

  return (
    <div className="container">
      <h1>Products</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="none">Sort by price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      {products.length === 0 && <p>No products found.</p>}

      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <p>₹{p.price}</p>
            <Link to={`/products/${p.id}`}>View details</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList