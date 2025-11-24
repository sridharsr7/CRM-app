import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login({ onAuth }) {
  const [formData, setFormData] = useState({ email:'', password:'' });
  const [error, setError] = useState('');
  const { email, password } = formData;
  const navigate = useNavigate();

  const onChange = e => setFormData({...formData, [e.target.name]: e.target.value});

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', formData);
      localStorage.setItem('token', res.data.token);
      onAuth();
      navigate('/dashboard');
    } catch(err) {
      setError(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <form onSubmit={onSubmit} className="space-y-6">
        <input type="email" placeholder="Email" name="email" value={email} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">Login</button>
      </form>
      <p className="mt-4">
        Don't have an account? <Link to="/register" className="text-blue-500 hover:underline">Register</Link>
      </p>
    </div>
  );
}

export default Login;
