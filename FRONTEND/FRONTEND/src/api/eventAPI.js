import axios from './axiosInstance';

export const getAllEvents = (params) => axios.get('/events', { params });
export const getEventDetails = (id) => axios.get(`/events/${id}`);
export const createEvent = (formData) => axios.post('/events', formData);
export const updateEvent = (id, formData) => axios.put(`/events/${id}`, formData);
export const deleteEvent = (id) => axios.delete(`/events/${id}`);
export const registerEvent = (id) => axios.post(`/events/${id}/register`);
export const cancelEventRegistration = (id) => axios.post(`/events/${id}/cancel`);

