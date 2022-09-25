import "../../assets/website/style.css";
import logo_h from "../../assets/website/img/logo_h.png";
import {  useState } from "react";
const Header = () => {
  const [isActive, setIsActive] = useState(false);
  const openMenuClick = () => { // the callback. Use a better name
    console.log("ss", isActive)
    setIsActive(!isActive)
  };
 

  return (
    <>
      <header id="header" className="fixed-top d-flex align-items-center">
        <div className="container d-flex align-items-center">
          <a href="index.html" className="logo me-auto">
            <img src={logo_h} alt="" />
          </a>

          <nav id="navbar" className={isActive ? 'navbar navbar-mobile' : 'navbar'}>
            <ul>
              <li><a href="index.html" className="active">Home</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="services.html">Products</a></li>
              <li><a href="pricing.html">Pricing</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="index.html" className="getstarted">Login</a></li>
            </ul>
            <i className={isActive ? 'bi mobile-nav-toggle bi-x' : 'bi bi-list mobile-nav-toggle'}  onClick={() => { openMenuClick(isActive); }} ></i>
          </nav>
        </div>
      </header> 
    </>
  );
};

export default Header;
