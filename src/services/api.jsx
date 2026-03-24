import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com'
});

export const fetchProducts = () => api.get('/products');
export const fetchCategories = () => api.get('/products/categories');
export const fetchProductById = (id) => api.get(`/products/${id}`);

export default api;
