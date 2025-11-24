const express = require('express');
const Customer = require('../models/Customer');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { name, email, phone, company, notes } = req.body;
  try {
    const newCustomer = new Customer({
      name, email, phone, company, notes, userId: req.user.id
    });
    const customer = await newCustomer.save();
    res.json(customer);
  } catch(err) {
    res.status(500).send('Server error');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const customers = await Customer.find({ userId: req.user.id });
    res.json(customers);
  } catch(err) {
    res.status(500).send('Server error');
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if(!customer || customer.userId.toString() !== req.user.id) {
      return res.status(404).json({ msg: 'Customer not found' });
    }
    res.json(customer);
  } catch(err) {
    res.status(500).send('Server error');
  }
});

router.put('/:id', auth, async (req, res) => {
  const { name, email, phone, company, notes } = req.body;
  try {
    let customer = await Customer.findById(req.params.id);
    if(!customer || customer.userId.toString() !== req.user.id) {
      return res.status(404).json({ msg: 'Customer not found' });
    }
    customer.name = name || customer.name;
    customer.email = email || customer.email;
    customer.phone = phone || customer.phone;
    customer.company = company || customer.company;
    customer.notes = notes || customer.notes;

    await customer.save();
    res.json(customer);
  } catch(err) {
    res.status(500).send('Server error');
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const deleted = await Customer.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deleted) {
      return res.status(404).json({ msg: 'Customer not found' });
    }
    console.log(`Customer ${req.params.id} removed by user ${req.user.id}`);
    return res.json({ msg: 'Customer removed' });
  } catch (err) {
    console.error('Delete customer error:', err);
    return res.status(500).json({ msg: 'Server error deleting customer' });
  }
});

module.exports = router;
