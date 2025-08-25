import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Employee from './src/models/Employee.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q5db';

async function run() {
  await mongoose.connect(MONGO_URI, { dbName: 'q5db' });
  console.log('Mongo connected for seed');

  // Clear old employees
  await Employee.deleteMany({});

  // Use consistent password
  const password = 'pass123';
  const passwordHash = await bcrypt.hash(password, 10);

  const emp = await Employee.create({
    name: 'Alice Example',
    email: 'alice@example.com',
    passwordHash: passwordHash,  // <-- uses pass123 now
    empId: 'EMP1001',
    department: 'Engineering',
    designation: 'Developer'
  });

  console.log('Seeded employee:');
  console.log({ email: emp.email, password }); // will log pass123
  await mongoose.disconnect();
}

run().catch(e => { 
  console.error(e); 
  process.exit(1); 
});
