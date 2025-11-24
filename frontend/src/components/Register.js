import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Register({ onAuth }) {
  const [formData, setFormData] = useState({ name:'', email:'', password:''});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const {name, email, password} = formData;

  const onChange = e => setFormData({...formData, [e.target.name]: e.target.value});

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/users/register', formData);
      setSuccess('Successfully registered. Please login.');
      setError('');
      setFormData({ name:'', email:'', password:'' });
    } catch(err) {
      const serverData = err.response?.data;
      const message = serverData?.msg || (typeof serverData === 'string' ? serverData : null) || err.message || 'Registration failed';
      setError(message);
      setSuccess('');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {success && <p className="text-green-600 text-center mb-4">{success}</p>}
      <form onSubmit={onSubmit} className="space-y-6">
        <input type="text" placeholder="Name" name="name" value={name} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="email" placeholder="Email" name="email" value={email} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">Register</button>
      </form>
      <p className="mt-4">
        Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
      </p>
    </div>
  );
}

export default Register;
