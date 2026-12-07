import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="navbar">
      <Link to="/">VÉLORA</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart">Cart ({totalItems})</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </nav>
  )
}

export default Navbar