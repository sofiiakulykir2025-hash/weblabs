import React from 'react';
import PrinterCard from './PrinterCard';
import PrimaryButton from './PrimaryButton';


const printersData = [
  {
    id: 1,
    name: "Epson EcoTank L3250",
    price: "7800",
    type: "Струменевий БФП",
    image: "/picture1.jpg"
  },
  {
    id: 2,
    name: "Canon i-SENSYS LBP6030B",
    price: "5400",
    type: "Лазерний",
    image: "/picture2.jpg"
  },
  {
    id: 3,
    name: "HP Smart Tank 515",
    price: "6900",
    type: "Струменевий БФП",
    image: "/picture3.jpg"
  },
  {
    id: 4,
    name: "Brother HL-L2300DR",
    price: "6100",
    type: "Лазерний",
    image: "/picture4.jpg"
  }
];

function PopularPrinters() {
  return (
    <section className="catalog">
      <h2>Популярні принтери</h2>
      <div className="printer-list">
        {printersData.map((printer) => (
          <PrinterCard 
            key={printer.id}
            name={printer.name} 
            price={printer.price} 
            type={printer.type} 
            image={printer.image} 
          />
        ))}
      </div>
      <PrimaryButton text="Переглянути більше" />
    </section>
  );
}

export default PopularPrinters;
