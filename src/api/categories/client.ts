import axios from 'axios'

// Local mock API (json-server). Start it with: npm run api
// Data lives in db.json at the project root
export const categoriesApi = axios.create({
  baseURL: 'http://localhost:3001',
})