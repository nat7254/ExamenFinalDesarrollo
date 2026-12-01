import axios from 'axios';
import { normalizeProducts } from '../utils/products.js';

const api = axios.create({ baseURL: 'https://api.escuelajs.co/api/v1', timeout: 12000 });
const local = axios.create({ timeout: 12000 });

export async function getProducts(source, signal) {
  const base = import.meta.env.BASE_URL;
  const response = source === 'api'
    ? await api.get('/products', { signal })
    : await local.get(`${base}products.json`, { signal });
  return normalizeProducts(response.data);
}
