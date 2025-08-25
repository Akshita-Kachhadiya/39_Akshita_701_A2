import { Router } from 'express';
import { auth } from '../middleware/auth.js';

const router = Router();

router.get('/', auth, async (req, res) => {
  const e = req.employee;
  res.json({ id: e._id, name: e.name, email: e.email, empId: e.empId, department: e.department, designation: e.designation, createdAt: e.createdAt });
});

export default router;
