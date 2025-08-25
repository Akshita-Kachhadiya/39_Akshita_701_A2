const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const Employee = require('../models/Employee');

function isAdminLoggedIn(req, res, next) {
  if (req.session && req.session.admin) return next();
  res.redirect('/admin/login');
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// list employees
router.get('/', isAdminLoggedIn, async (req, res) => {
  try {
    const employees = await Employee.find({ adminId: req.session.admin._id });
    res.render('employees/index', { employees, admin: req.session.admin });
  } catch (err) {
    console.error('Error fetching employees:', err);
    res.render('employees/index', { employees: [], admin: req.session.admin, error: 'Error fetching employees' });
  }
});

// add form
router.get('/add', isAdminLoggedIn, (req, res) => {
  res.render('employees/add', { error: null, employee: null });
});

// add submit
router.post('/add', isAdminLoggedIn, async (req, res) => {
  try {
    const { name, email, basic, hra, allowances } = req.body;
    // ensure numeric
    const basicN = Number(basic) || 0;
    const hraN = Number(hra) || 0;
    const allowancesN = Number(allowances) || 0;

    const empId = `EMP-${Date.now()}`;
    const plainPassword = Math.random().toString(36).slice(-8);
    const hashed = await bcrypt.hash(plainPassword, 10);

    const gross = basicN + hraN + allowancesN;
    const tax = gross * 0.1;
    const net = gross - tax;

    const newEmployee = new Employee({
      adminId: req.session.admin._id,
      empId, name, email, password: hashed,
      basic: basicN, hra: hraN, allowances: allowancesN,
      gross, tax, net
    });

    await newEmployee.save();

    // send email (may fail if SMTP not configured)
    try {
      await transporter.sendMail({
        from: process.env.FROM_EMAIL,
        to: email,
        subject: 'Welcome to Company',
        text: `Hi ${name}\nYour EmpID: ${empId}\nPassword: ${plainPassword}\nGross: ${gross}\nNet: ${net}`
      });
    } catch(e) {
      console.warn('Email send failed (check SMTP settings):', e.message);
    }

    res.redirect('/admin/employees');
  } catch (err) {
    console.error('Error adding employee:', err);
    res.render('employees/add', { error: 'Error adding employee. Check server logs.', employee: null });
  }
});

// edit view
router.get('/edit/:id', isAdminLoggedIn, async (req, res) => {
  try {
    const emp = await Employee.findOne({ _id: req.params.id, adminId: req.session.admin._id });
    if (!emp) return res.redirect('/admin/employees');
    res.render('employees/add', { error: null, employee: emp });
  } catch (err) {
    console.error(err);
    res.redirect('/admin/employees');
  }
});

// edit submit
router.post('/edit/:id', isAdminLoggedIn, async (req, res) => {
  try {
    const { name, email, basic, hra, allowances } = req.body;
    const basicN = Number(basic) || 0;
    const hraN = Number(hra) || 0;
    const allowancesN = Number(allowances) || 0;
    const gross = basicN + hraN + allowancesN;
    const tax = gross * 0.1;
    const net = gross - tax;

    await Employee.findOneAndUpdate(
      { _id: req.params.id, adminId: req.session.admin._id },
      { name, email, basic: basicN, hra: hraN, allowances: allowancesN, gross, tax, net }
    );
    res.redirect('/admin/employees');
  } catch (err) {
    console.error(err);
    res.redirect('/admin/employees');
  }
});

// delete
router.post('/delete/:id', isAdminLoggedIn, async (req, res) => {
  try {
    await Employee.findOneAndDelete({ _id: req.params.id, adminId: req.session.admin._id });
    res.redirect('/admin/employees');
  } catch (err) {
    console.error(err);
    res.redirect('/admin/employees');
  }
});

module.exports = router;
