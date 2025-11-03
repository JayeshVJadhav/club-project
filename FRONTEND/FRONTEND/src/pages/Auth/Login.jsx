import React, { useState } from 'react';
import axios from '../../api/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { toast } from '../../utils/toast';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', role: 'student' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      // Use role from backend response instead of form.role for security
      localStorage.setItem('role', res.data.user?.role || form.role);
      toast.success('Login successful!');
      const userRole = res.data.user?.role || form.role;
      navigate(userRole === 'club' ? '/dashboard/club' : '/dashboard/student');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" name="email" placeholder="Email" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" className="w-full border p-2 rounded" onChange={handleChange} required />
        <select name="role" className="w-full border p-2 rounded" value={form.role} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="club">Club</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Login</button>
      </form>
    </div>
  );
};

export default Login;
