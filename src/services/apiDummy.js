//importamos el axios para hacer peticiones HTTP
import axios from 'axios';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000, 
});
