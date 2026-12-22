import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPrinterById } from '../api/printersApi';
import Loader from '../components/Loader.jsx';
import SecondaryButton from '../components/SecondaryButton';

function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [printer, setPrinter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrinter = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getPrinterById(id);
        setPrinter(data);
      } catch {
        setError('Товар не знайдено або сервер недоступний!');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrinter();
  }, [id]);

  if (isLoading) {
    return (
      <div className="page-container">
        <Loader />
      </div>
    );
  }

  if (error || !printer) {
    return (
      <div className="page-container">
        <h2>{error || 'Товар не знайдено!'}</h2>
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
          <p><strong>Швидкість друку:</strong> {printer.speed} стор./хв</p>
          <p><strong>Опис:</strong> {printer.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ItemPage;
