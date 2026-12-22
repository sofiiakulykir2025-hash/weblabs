import React from 'react';
import Navigation from './Navigation';

function Header() {
  return (
    <header className="header">
      <h1>Магазин Принтерів "PrintMarket"</h1>
      <p>Найкраща техніка для друку за вигідними цінами</p>
      <Navigation />
    </header>
  );
}

export default Header;
