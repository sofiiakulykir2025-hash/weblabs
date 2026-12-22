import React from 'react';
import PrinterCard from './PrinterCard';
import PrimaryButton from './PrimaryButton';
import Select from './Select';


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

const typeOptions = [
  { value: "all", label: "Усі типи" },
  { value: "Струменевий БФП", label: "Струменевий БФП" },
  { value: "Лазерний", label: "Лазерний" }
];

// пошук і фільтр поки тільки для вигляду, працюватимуть у лабі 8
function Catalog() {
  return (
    <section className="catalog">
      <h2>Наші Принтери</h2>

      <div className="filters-bar">
        <input type="text" className="search-input" placeholder="Пошук принтера..." />
        <Select options={typeOptions} />
        <PrimaryButton text="Застосувати" />
      </div>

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
    </section>
  );
}

export default Catalog;
