import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalAmount } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Go to products</Link>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>
            Quantity:{' '}
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
              -
            </button>{' '}
            {item.quantity}{' '}
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
              +
            </button>
          </p>
          <p>Subtotal: ₹{item.price * item.quantity}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h2>Total: ₹{totalAmount}</h2>
    </div>
  )
}

export default Cart