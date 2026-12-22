import React, { useContext, useState } from 'react';
import { PrintersContext } from '../context/PrintersContext';
import PrinterCard from '../components/PrinterCard.jsx';
import Select from '../components/Select.jsx';

const typeOptions = [
  { value: 'all', label: 'Усі типи' },
  { value: 'Струменевий БФП', label: 'Струменевий БФП' },
  { value: 'Лазерний', label: 'Лазерний' },
];

const priceOptions = [
  { value: 'all', label: 'Будь-яка ціна' },
  { value: '6000', label: 'До 6000 грн' },
  { value: '7000', label: 'До 7000 грн' },
  { value: '8000', label: 'До 8000 грн' },
];

function Catalog() {
  const printers = useContext(PrintersContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');


  const filteredPrinters = printers.filter((printer) => {
    const matchesSearch =
      printer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (printer.description && printer.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = selectedType === 'all' || printer.type === selectedType;
    const matchesPrice = maxPrice === 'all' || printer.price <= Number(maxPrice);

    return matchesSearch && matchesType && matchesPrice;
  });

  return (
    <div className="page-container">
      <h2>Каталог Принтерів</h2>

      <div className="filters-bar">
        <input
          type="text"
          placeholder="Пошук за назвою або описом..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <Select
          options={typeOptions}
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        />

        <Select
          options={priceOptions}
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <div className="printer-grid">
        {filteredPrinters.length > 0 ? (
          filteredPrinters.map((printer) => (
            <PrinterCard key={printer.id} printer={printer} />
          ))
        ) : (
          <p className="no-results">Принтерів за вашим запитом не знайдено.</p>
        )}
      </div>
    </div>
  );
}

export default Catalog;
