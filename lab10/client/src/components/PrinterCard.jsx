import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

function PrinterCard({ printer }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={printer.image} alt={printer.name} className="card-img" />
      <h3>{printer.name}</h3>
      <p><strong>Тип:</strong> {printer.type}</p>
      <p><strong>Ціна:</strong> {printer.price} грн</p>
      
      <PrimaryButton
        text="Переглянути детальніше"
        onClick={() => navigate(`/catalog/${printer.id}`)}
      />
    </div>
  );
}

export default PrinterCard;
