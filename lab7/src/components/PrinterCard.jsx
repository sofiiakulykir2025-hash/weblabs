import React from 'react';
import PrimaryButton from './PrimaryButton';

function PrinterCard({ name, price, type, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p><strong>Тип:</strong> {type}</p>
      <p><strong>Ціна:</strong> {price} грн</p>
      <PrimaryButton text="Переглянути детальніше" />
    </div>
  );
}

export default PrinterCard;
