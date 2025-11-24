const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.MONGO_URI) {
  console.error('MONGO_URI is not defined. Check backend/.env');
} else {
  try {
    mongoose.connect(process.env.MONGO_URI)
      .then(() => console.log('MongoDB connected'))
      .catch(err => console.error('Mongo connection error:', err));
  } catch (err) {
    console.error('Mongo connection (sync) error:', err);
  }
}

app.use('/api/users', require('./routes/users'));
app.use('/api/customers', require('./routes/customers'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
