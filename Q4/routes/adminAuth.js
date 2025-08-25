const express = require('express');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const router = express.Router();

router.get('/admin/login', (req, res) => {
  res.render('login', { error: null });
});

router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) return res.render('login', { error: 'Invalid email or password' });

    if (!admin.password) return res.render('login', { error: 'No password set for admin' });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.render('login', { error: 'Invalid email or password' });

    req.session.admin = { _id: admin._id, email: admin.email, username: admin.username };
    res.redirect('/admin/employees');
  } catch (err) {
    console.error('Login error:', err);
    res.render('login', { error: 'Server error' });
  }
});

router.get('/admin/logout', (req, res) => {
  req.session.destroy(()=> res.redirect('/admin/login'));
});

module.exports = router;
