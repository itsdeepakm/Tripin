import './navbar.css'
import Logo from '../assets/logo.jpeg'
import Login from './login'
import { Link } from "react-router-dom";



export default function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <img src={Logo} alt="logo" className="logo-img" />
        </div>
        <div className="namediv">
          <h3 className="name">Tripin</h3>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/travel">Travel</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>
    </>
  )
}
