import { APP_CONFIG } from '../config.js';

let items = JSON.parse(localStorage.getItem(APP_CONFIG.STORAGE_KEY)) ?? [];

export const saveItems = () => {
  localStorage.setItem(APP_CONFIG.STORAGE_KEY, JSON.stringify(items));
};

export const getItems = () => items;

export const createItem = ({ name, role, salary }) => {
  const newItem = {
    id: Date.now(),
    name,
    role,
    salary,
    active: true
  };

  items = [...items, newItem];
  saveItems();
};

export const deleteItem = id => {
  items = items.filter(item => item.id !== id);
  saveItems();
};