import React, { createContext, useState } from 'react';
import { initialPrinters } from '../data/printers';

export const PrintersContext = createContext([]);

export function PrintersProvider({ children }) {
  const [printers] = useState(initialPrinters);

  return (
    <PrintersContext.Provider value={printers}>
      {children}
    </PrintersContext.Provider>
  );
}
