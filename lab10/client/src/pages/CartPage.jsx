import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { addToCart, decreaseQuantity, removeFromCart } from '../redux/actions';
import './CartPage.css';

function CartPage() {
  const cartItems = useSelector((state) => state.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="page-container cart-page">
      <h2>Кошик покупок</h2>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <p>Ваш кошик наразі порожній.</p>
          <PrimaryButton text="Перейти до каталогу" onClick={() => navigate('/catalog')} />
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="item-price">{item.price} грн</p>
                </div>

                <div className="cart-item-controls">
                  <SecondaryButton
                    text="−"
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                  />
                  <span className="cart-quantity">{item.quantity}</span>
                  <SecondaryButton
                    text="+"
                    onClick={() => dispatch(addToCart(item))}
                  />
                </div>

                <div className="cart-item-subtotal">
                  <strong>{item.price * item.quantity} грн</strong>
                </div>

                <SecondaryButton
                  text="Видалити"
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="remove-btn"
                />
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Загальна сума: {totalPrice} грн</h3>
            <div className="cart-actions">
              <SecondaryButton text="← Продовжити покупки" onClick={() => navigate('/catalog')} />
              <PrimaryButton text="Оформити замовлення" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
