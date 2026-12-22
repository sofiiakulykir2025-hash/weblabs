import { legacy_createStore as createStore } from 'redux';
import { cartReducer } from './reducers';

const store = createStore(cartReducer);

store.subscribe(() => {
  try {
    const currentItems = store.getState().items;
    localStorage.setItem('cartItems', JSON.stringify(currentItems));
  } catch (error) {
    console.error('Помилка збереження кошика в localStorage:', error);
  }
});

export default store;