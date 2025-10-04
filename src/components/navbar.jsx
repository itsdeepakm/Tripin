import './navbar.css'
import Logo from '../assets/logo.jpeg'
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
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Travel</a>
          <a href="#">Login</a>
        </div>
      </nav>
    </>
  )
}
