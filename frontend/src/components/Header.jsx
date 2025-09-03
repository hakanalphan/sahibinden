import React from 'react';
import '../css/Header.css'
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar" style={{marginTop:'-350px'}}>
      <div className="navbar-left">
        <div className="logo">

            <p  className='btn otobid'>sahibinden.com</p>
        </div>
        <input
          type="text"
          className="search-bar"
          placeholder="Kelime, ilan no veya mağaza adı ile ara"
        />
        <button className="search-button">
          <i className="fa fa-search"></i>
        </button>
      </div>
      <div className="navbar-right">
        <Link to="/login">
        <a   href="#" className="link">Giriş Yap</a></Link>
        <Link to="/Signup">

        <a href="#" className="link">Hesap Aç</a></Link>

        <button className="btn ilan">Ücretsiz* İlan Ver</button>
      </div>
    </nav>
  );
};

export default Header;
