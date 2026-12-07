import { useParams, Link } from 'react-router-dom'
import { sampleProducts } from '../services/sampleProducts'

function ProductDetails() {
  const { id } = useParams()
  const product = sampleProducts.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="container">
        <p>Product not found.</p>
        <Link to="/products">Back to products</Link>
      </div>
    )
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
    </div>
  )
}

export default ProductDetails