import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/actions';
import { getPrinterById } from '../api/printersApi';
import Loader from '../components/Loader.jsx';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [printer, setPrinter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedMessage, setAddedMessage] = useState(false);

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

  const handleAddToCart = () => {
    dispatch(addToCart(printer));
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 1500);
  };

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

          <PrimaryButton
            text={addedMessage ? 'Додано в кошик!' : 'Додати в кошик'}
            onClick={handleAddToCart}
          />
        </div>
      </div>
    </div>
  );
}

export default ItemPage;
