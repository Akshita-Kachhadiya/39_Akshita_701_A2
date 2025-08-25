import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './src/routes/auth.js';
import meRoutes from './src/routes/me.js';
import leaveRoutes from './src/routes/leaves.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q5db';

mongoose.connect(MONGO_URI, { dbName: 'q5db' }).then(()=>{
  console.log('Mongo connected');
  app.listen(PORT, ()=> console.log('Q5 backend on http://localhost:'+PORT));
}).catch(err=>{
  console.error('Mongo connection error', err);
  process.exit(1);
});

app.get('/', (req,res)=> res.json({ ok: true, app: 'Q5 Employee Site API' }));
app.use('/api/auth', authRoutes);
app.use('/api/me', meRoutes);
app.use('/api/leaves', leaveRoutes);
