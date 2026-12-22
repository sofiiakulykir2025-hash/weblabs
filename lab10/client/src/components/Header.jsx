import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartItems = useSelector((state) => state.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <h1>Магазин Принтерів "PrintMarket"</h1>
      <p>Найкраща техніка для друку за вигідними цінами</p>
      <nav className="nav-links">
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/cart">Кошик ({totalCount})</Link>
      </nav>
    </header>
  );
}

export default Header;