import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Вітаємо в нашому магазині!</h2>
        <p>У нас ви знайдете лазерні та струменеві принтери для дому та офісу.</p>
        
        <div style={{ marginTop: '15px' }}>
          <PrimaryButton 
            text="Переглянути каталог" 
            onClick={() => navigate('/catalog')} 
          />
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
