import jwt from 'jsonwebtoken';
import Employee from '../models/Employee.js';

export const auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'No token provided' });
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const emp = await Employee.findById(payload.id);
    if (!emp) return res.status(401).json({ message: 'Employee not found' });
    req.employee = emp;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
