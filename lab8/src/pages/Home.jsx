import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

function Home() {
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="page-container">
      <section className="hero">
        <h2>Вітаємо в PrintMarket!</h2>
        <p>Знайдіть ідеальний принтер для дому та офісу.</p>
        <PrimaryButton text="Перейти до каталогу" onClick={() => navigate('/catalog')} />
      </section>

      <section className="info-section">
        <h3>Про наш магазин</h3>
        <p>Ми пропонуємо широкий вибір друкованої техніки з гарантією якості.</p>

        {showMore && (
          <div className="extra-info">
            <h4> Чому саме ми?</h4>
            <p>1. Понад 10 років досвіду на ринку оргтехніки.</p>
            <p>2. Офіційна гарантія та власна служба підтримки.</p>
            <p>3. Швидка доставка по всій Україні протягом 1-2 днів.</p>
          </div>
        )}

        <SecondaryButton
          text={showMore ? 'Згорнути' : 'Переглянути більше'}
          onClick={() => setShowMore(!showMore)}
        />
      </section>
    </div>
  );
}

export default Home;
