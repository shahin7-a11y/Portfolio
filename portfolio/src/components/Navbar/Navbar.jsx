import "../Navbar/navbar.css"
import AnchorLink from "react-anchor-link-smooth-scroll";
import { Link } from "react-scroll";

function Navbar({ setviewdiv }) {
  return (

    <nav className="home-navbar">
      <div className="logo">
        <div className="circle">S</div>
        <span>SHAHIN</span>
      </div>
      <div className="navbar-three-dots">
        <i class="bi bi-three-dots-vertical"></i>
      </div>
      <ul className="home-nav-links">

        <li> <Link to="home" smooth={true} duration={1000} className="active">
          Home
        </Link></li>
        <li> <Link to="about" smooth={true} duration={1000}>
          About
        </Link></li>
        <li> <Link to="process" smooth={true} duration={1000} >
          Process
        </Link></li>
        <li> <Link to="portfolio" smooth={true} duration={1000} >
          Portfolio
        </Link></li>
        {/* <li><a href="#">Blog</a></li> */}
        <li> <Link to="service" smooth={true} duration={1000} >
          Service
        </Link></li>
        <li> <Link to="contact" smooth={true} duration={1000}  className="active">
          Contact
        </Link></li>
      </ul>
    </nav>

  )
}
export { Navbar }