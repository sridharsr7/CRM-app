import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name:'', email:'', phone:'', company:'', notes:'' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customers', 
        { headers: { Authorization: `Bearer ${token}` } });
      setCustomers(res.data);
    } catch (err) {
      setError('Failed to fetch customers');
    }
  };

  const onChange = e => setForm({...form, [e.target.name]: e.target.value});

  const onSubmit = async e => {
    e.preventDefault();
    try {
      if(editingId) {
        await axios.put(`http://localhost:5000/api/customers/${editingId}`, form,
          { headers: { Authorization: `Bearer ${token}` } });
        setEditingId(null);
      } else {
        await axios.post('http://localhost:5000/api/customers', form,
          { headers: { Authorization: `Bearer ${token}` } });
      }
      setForm({ name:'', email:'', phone:'', company:'', notes:'' });
      fetchCustomers();
      setError('');
    } catch(err) {
      setError('Error saving customer');
    }
  };

  const onEdit = customer => {
    setEditingId(customer._id);
    setForm({ 
      name: customer.name, email: customer.email, phone: customer.phone, 
      company: customer.company, notes: customer.notes 
    });
  };

  const onDelete = async id => {
    try {
      await axios.delete(`http://localhost:5000/api/customers/${id}`, 
        { headers: { Authorization: `Bearer ${token}` } });
      fetchCustomers();
    } catch (err) {
      setError('Error deleting customer');
    }
  };

  const onLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Customer Dashboard</h2>
        <button onClick={onLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">Logout</button>
      </div>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="name" value={form.name} onChange={onChange} placeholder="Name" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="email" value={form.email} onChange={onChange} placeholder="Email" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="company" value={form.company} onChange={onChange} placeholder="Company" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <textarea name="notes" value={form.notes} onChange={onChange} placeholder="Notes" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <div className="flex space-x-4">
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">{editingId ? 'Update' : 'Add'} Customer</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name:'', email:'', phone:'', company:'', notes:'' }) }} className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">Cancel</button>}
        </div>
      </form>

      <ul className="bg-white p-6 rounded-lg shadow-md space-y-4">
        {customers.map(c => (
          <li key={c._id} className="flex flex-col md:flex-row justify-between items-center p-4 border-b last:border-b-0">
            <div className="flex-1 mb-4 md:mb-0"><strong>{c.name}</strong> - {c.email} - {c.phone} - {c.company}</div>
            <div className="flex space-x-2">
              <button onClick={() => onEdit(c)} className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition-colors">Edit</button>
              <button onClick={() => onDelete(c._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
