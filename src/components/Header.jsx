import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../assets/Logo.jpg';


function Header() {

  return (
    <header className="header">
      <div className="header__marca">
        <img src={logo} alt="Logo de FrutiValle" className="header__logo" />
        <div>
          <h1 className="header__titulo">FrutiValle</h1>
          <p className="header__lema">Este mercado en linea esta echo con react  </p>
        </div>
      </div>

    </header>
  );
}

export default Header;
