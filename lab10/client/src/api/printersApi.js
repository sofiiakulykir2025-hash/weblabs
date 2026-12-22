import axios from 'axios';

const API_URL = 'http://localhost:3000/printers';


export const getPrinters = async (filters = {}) => {
  const params = {};

  if (filters.type && filters.type !== 'all') {
    params.type = filters.type;
  }

  if (filters.maxPrice && filters.maxPrice !== 'all') {
    params.maxPrice = filters.maxPrice;
  }

  const response = await axios.get(API_URL, { params });
  return response.data;
};


export const getPrinterById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};
