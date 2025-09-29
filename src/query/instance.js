import axios from 'axios';
import { domen } from '../domen.js';

const userInfo = localStorage.getItem("Info");
const token = userInfo ? JSON.parse(userInfo).jwtToken : '';

const instance = axios.create({
  baseURL: domen,
  headers: {
    'Content-Type': 'application/json',
     'Accept': 'application/json',
    Authorization: `Bearer ${token}`,
  },
});

// instance.interceptors.response.use(
//     response => response,
//     error => {
//       if (error.response?.status === 401) {
//         localStorage.removeItem('Info');
//         window.location.href = '/'; // 👈 yoki navigate('/'), lekin hook emas
//       }
//       return Promise.reject(error);
//     }
// );

export default instance;


