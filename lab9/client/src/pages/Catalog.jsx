import React, { useState, useEffect } from 'react';
import { getPrinters } from '../api/printersApi';
import PrinterCard from '../components/PrinterCard.jsx';
import Loader from '../components/Loader.jsx';
import Select from '../components/Select.jsx';

const typeOptions = [
  { value: 'all', label: 'Усі типи' },
  { value: 'Струменевий БФП', label: 'Струменевий БФП' },
  { value: 'Лазерний', label: 'Лазерний' },
  { value: 'БФП', label: 'БФП' },
  { value: 'Матричний', label: 'Матричний' },
];

const priceOptions = [
  { value: 'all', label: 'Будь-яка ціна' },
  { value: '7500', label: 'До 7500 грн' },
  { value: '10000', label: 'До 10000 грн' },
  { value: '20000', label: 'До 20000 грн' },
];

function Catalog() {
  const [printers, setPrinters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');


  useEffect(() => {
    const fetchPrinters = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getPrinters({ type: selectedType, maxPrice });
        setPrinters(data);
      } catch (err) {
        setError('Помилка завантаження даних. Перевірте, чи запущений сервер на порту 3000.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrinters();
  }, [selectedType, maxPrice]);


  const filteredPrinters = printers.filter((printer) => {
    const matchesSearch =
      printer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (printer.description && printer.description.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSearch;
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

      {isLoading ? (
        <Loader />
      ) : error ? (
        <p className="no-results">{error}</p>
      ) : (
        <div className="printer-grid">
          {filteredPrinters.length > 0 ? (
            filteredPrinters.map((printer) => (
              <PrinterCard key={printer.id} printer={printer} />
            ))
          ) : (
            <p className="no-results">Принтерів за вашим запитом не знайдено.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Catalog;
