require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const bcrypt = require('bcryptjs');

const adminAuthRoutes = require('./routes/adminAuth');
const employeeRoutes = require('./routes/employee');
const Admin = require('./models/Admin');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboardcat',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }
}));

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Routes (mounted after middleware)
app.use('/', adminAuthRoutes);
app.use('/admin/employees', employeeRoutes);

// Connect to Mongo and create default admin if missing
mongoose.connect(process.env.MONGO_URI, {})
  .then(async () => {
    console.log('✅ MongoDB connected');

    try {
      const existing = await Admin.findOne({ username: 'admin' });
      if (!existing) {
        const hash = await bcrypt.hash('admin123', 10);
        await Admin.create({ username: 'admin', email: 'admin@gmail.com', password: hash });
        console.log('✅ Default admin created: admin / admin123 (email: admin@gmail.com)');
      } else {
        console.log('ℹ️ Admin already exists');
      }
    } catch(err) {
      console.error('Error creating default admin:', err);
    }

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error('❌ MongoDB error:', err));
