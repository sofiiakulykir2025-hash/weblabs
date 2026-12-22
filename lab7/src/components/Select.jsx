import React from 'react';

function Select({ options, onChange }) {
  return (
    <select className="custom-select" onChange={onChange}>
      {options.map((option, index) => (         //метод map() бере масив об'єктів options і перетворює кожен об'єкт на окремий тег <option> для випадаючого списку
        <option key={index} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default Select;