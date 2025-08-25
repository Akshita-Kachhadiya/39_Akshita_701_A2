import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import Leave from '../models/Leave.js';

const router = Router();

router.post('/', auth, async (req, res) => {
  try {
    const { date, reason } = req.body;
    if (!date || !reason) return res.status(400).json({ message: 'date and reason required' });
    const lv = await Leave.create({ employee: req.employee._id, date, reason, grant: 'no' });
    res.json(lv);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get('/', auth, async (req, res) => {
  const items = await Leave.find({ employee: req.employee._id }).sort({ createdAt: -1 });
  res.json(items);
});

export default router;
