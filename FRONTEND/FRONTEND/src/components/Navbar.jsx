import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">College Clubs</Link>
      <div className="space-x-4">
        {localStorage.getItem('token') ? (
          <>
            {role === 'club' && <Link to="/dashboard/club">Dashboard</Link>}
            {role === 'student' && <Link to="/dashboard/student">Dashboard</Link>}
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register/student" className="hover:underline">Register Student</Link>
            <Link to="/register/club" className="hover:underline">Register Club</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
