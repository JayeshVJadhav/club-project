import axios from './axiosInstance';

export const getStudentProfile = () => axios.get('/students/me');
export const updateStudentProfile = (data) => axios.put('/students/me', data);
export const getStudentEvents = () => axios.get('/students/me/events');
