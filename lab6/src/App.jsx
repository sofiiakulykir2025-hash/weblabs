import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PopularPrinters from './components/PopularPrinters';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <PopularPrinters />
      </main>
      <Footer />
    </div>
  );
}

export default App;
