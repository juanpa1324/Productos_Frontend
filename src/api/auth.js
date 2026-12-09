import axios from './axiosInstance';

//Llamada al api para registro de usuarios
export const registerRequest = user => axios.post('/register', user);

//Llamada al api para iniciar sesión
export const loginRequest = user => axios.post('/login', user);

//Llamada al api para validar el token de inicio de sesión
export const verifyTokenRequest = () => axios.get('/verify');

export const logoutRequest = () => axios.post('/logout');