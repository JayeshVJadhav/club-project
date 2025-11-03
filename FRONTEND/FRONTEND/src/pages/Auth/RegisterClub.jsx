import React, { useState } from 'react';
import axios from '../../api/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { toast } from '../../utils/toast';

const RegisterClub = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', description:'', website:'' });

  const handleChange = (e) => setForm({...form,[e.target.name]:e.target.value});
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/register/club', form);
      localStorage.setItem('token', res.data.token);
      // Use role from backend response for consistency
      localStorage.setItem('role', res.data.user?.role || 'club');
      toast.success('Registered successfully!');
      navigate('/dashboard/club');
    } catch (err) {
      // Handle validation errors
      const errorMessage = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">Register Club</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Club Name" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="text" name="description" placeholder="Description" className="w-full border p-2 rounded" onChange={handleChange} />
        <input type="text" name="website" placeholder="Website URL" className="w-full border p-2 rounded" onChange={handleChange} />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Register</button>
      </form>
    </div>
  );
};

export default RegisterClub;
