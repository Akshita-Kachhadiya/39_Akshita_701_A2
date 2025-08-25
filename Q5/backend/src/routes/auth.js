import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Employee from '../models/Employee.js';

const router = Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const emp = await Employee.findOne({ email });
    if (!emp) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, emp.passwordHash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: emp._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, employee: { id: emp._id, name: emp.name, email: emp.email, empId: emp.empId, department: emp.department, designation: emp.designation } });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
