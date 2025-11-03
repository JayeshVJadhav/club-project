import axios from './axiosInstance';

export const getClubProfile = () => axios.get('/clubs/me');
export const updateClubProfile = (data) => axios.put('/clubs/me', data);
export const getClubEvents = () => axios.get('/clubs/me/events');
