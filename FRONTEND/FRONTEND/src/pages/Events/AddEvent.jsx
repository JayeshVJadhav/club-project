import React, { useState } from 'react';
import { createEvent } from '../../api/eventAPI';
import { useNavigate } from 'react-router-dom';
import { toast } from '../../utils/toast';

const AddEvent = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    venue: '',
    registrationLink: '',
    banner: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach(key => formData.append(key, form[key]));
      await createEvent(formData);
      toast.success('Event created!');
      navigate('/dashboard/club');
    } catch (err) {
      console.error(err);
      toast.error('Failed to create event');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">Add Event</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" className="w-full border p-2 rounded" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="date" name="date" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="text" name="venue" placeholder="Venue" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="text" name="registrationLink" placeholder="Registration Link" className="w-full border p-2 rounded" onChange={handleChange} />
        <input type="file" name="banner" className="w-full" onChange={handleChange} />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Create Event</button>
      </form>
    </div>
  );
};

export default AddEvent;
