import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PrintersContext } from '../context/PrintersContext';
import SecondaryButton from '../components/SecondaryButton';

function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const printers = useContext(PrintersContext);

  const printer = printers.find((p) => p.id === id);

  if (!printer) {
    return (
      <div className="page-container">
        <h2>Товар не знайдено!</h2>
        <SecondaryButton text="Назад до каталогу" onClick={() => navigate('/catalog')} />
      </div>
    );
  }

  return (
    <div className="page-container item-details">
      <SecondaryButton
        text="← Назад до каталогу"
        onClick={() => navigate('/catalog')}
        className="back-btn"
      />

      <div className="item-content">
        <img src={printer.image} alt={printer.name} className="item-img" />
        <div className="item-info">
          <h2>{printer.name}</h2>
          <p className="item-price">{printer.price} грн</p>
          <p><strong>Тип пристрою:</strong> {printer.type}</p>
          <p><strong>Колір:</strong> {printer.color}</p>
          <p><strong>Опис:</strong> {printer.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ItemPage;
