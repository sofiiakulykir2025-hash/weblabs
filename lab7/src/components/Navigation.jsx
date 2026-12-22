import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="nav-links">
      <Link to="/">Головна</Link>
      <Link to="/catalog">Каталог</Link>
    </nav>
  );
}

export default Navigation;