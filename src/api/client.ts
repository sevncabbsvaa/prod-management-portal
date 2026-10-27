import axios from 'axios'

// Free sample API for products (https://fakestoreapi.com)
export const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
})