import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <h1>Магазин Принтерів "PrintMarket"</h1>
      <p>Найкраща техніка для друку за вигідними цінами</p>
      <nav className="nav-links">
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог</Link>
      </nav>
    </header>
  );
}

export default Header;
