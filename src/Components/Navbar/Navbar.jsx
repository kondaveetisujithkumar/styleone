import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useShop } from '../../Context/ShopContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout, cartItems } = useShop()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch {
      // Error logged in ShopContext
    }
  }

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo">STYLEONE</Link>
      <nav className="nav-menu">
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/mens">Men</NavLink>
        <NavLink to="/womens">Women</NavLink>
        <NavLink to="/kids">Kids</NavLink>
      </nav>
      <div className="nav-actions">
        {user ? (
          <button type="button" className="nav-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
        <Link to="/cart" className="nav-cart-link">
          Cart
          {cartItems.length > 0 && (
            <span className="nav-cart-count">{cartItems.length}</span>
          )}
        </Link>
      </div>
    </header>
  )
}
