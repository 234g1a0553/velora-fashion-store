import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { sampleProducts } from '../services/sampleProducts'
import { useCart } from '../hooks/useCart'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [message, setMessage] = useState('')
  const product = sampleProducts.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="container">
        <p>Product not found.</p>
        <Link to="/products">Back to products</Link>
      </div>
    )
  }

  const handleAdd = () => {
    addToCart(product)
    setMessage('Added to cart')
  }

  return (
    <div className="container">
      <Link to="/products">Back to products</Link>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Category: {product.category}</p>
      <p>Color: {product.color}</p>
      <p>Sizes: {product.sizes.join(', ')}</p>
      <p>Price: ₹{product.price}</p>
      <p>{product.stock > 0 ? `In stock: ${product.stock}` : 'Out of stock'}</p>

      <button onClick={handleAdd} disabled={product.stock === 0}>
        Add to Cart
      </button>
      {message && <p className="success">{message}</p>}
    </div>
  )
}

export default ProductDetails