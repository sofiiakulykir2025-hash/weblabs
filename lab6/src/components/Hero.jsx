import React from 'react';
import PrimaryButton from './PrimaryButton';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Вітаємо в нашому магазині!</h2>
        <p>У нас ви знайдете лазерні та струменеві принтери для дому та офісу.</p>
        
        <div style={{ marginTop: '15px' }}>
          <PrimaryButton text="Переглянути каталог" />
        </div>
      </div>

      <div className="hero-image">
        <img 
          src="/picture5.jpg" 
          alt="Принтери" 
        />
      </div>
    </section>
  );
}

export default Hero;
