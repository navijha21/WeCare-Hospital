const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const Department = require('../models/Department');
const Service = require('../models/Service');
const Doctor = require('../models/Doctor');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const { servicesData, hospitalData } = require('./seedData');

const seed = async () => {
  await connectDB();

  // Clear existing collections
  await Department.deleteMany();
  await Service.deleteMany();
  await Doctor.deleteMany();
  await User.deleteMany({ email: { $regex: /@wecarehospitals\.in$/ } });
  await Appointment.deleteMany();

  // 1. Seed Departments & Services
  const departments = hospitalData.map((d) => ({
    slug: d.id,
    name: d.name,
    icon: d.icon,
    isEmergency: !!d.isEmergency,
    desc: d.desc,
    doctors: d.doctors,
  }));

  const services = servicesData.map((s) => ({
    slug: s.id,
    name: s.name,
    desc: s.desc,
    price: s.price,
    icon: s.icon,
  }));

  await Department.insertMany(departments);
  await Service.insertMany(services);

  // 2. Create Doctors & User Accounts
  const doctorPasswordHash = await bcrypt.hash('Doctor@123', 12);
  const patientPasswordHash = await bcrypt.hash('Patient@123', 12);
  const adminPasswordHash = await bcrypt.hash('Admin@123', 12);

  // Demo Admin
  await User.create({
    name: 'Hospital Administrator',
    email: 'admin@wecarehospitals.in',
    passwordHash: adminPasswordHash,
    role: 'admin',
  });

  // Demo Patient
  const demoPatient = await User.create({
    name: 'Rahul Sharma',
    email: 'patient@wecarehospitals.in',
    passwordHash: patientPasswordHash,
    role: 'patient',
  });

  // Seed Doctors across departments
  const doctorDocs = [];
  for (const dept of hospitalData) {
    for (const doc of dept.doctors) {
      const emailSlug = doc.name.toLowerCase().replace(/dr\.\s*/i, '').replace(/[^a-z]/g, '');
      const docEmail = `dr.${emailSlug}@wecarehospitals.in`;

      const user = await User.create({
        name: doc.name,
        email: docEmail,
        passwordHash: doctorPasswordHash,
        role: 'doctor',
      });

      const doctorRecord = await Doctor.create({
        userId: user._id,
        name: doc.name,
        email: docEmail,
        title: doc.title,
        qual: doc.qual,
        exp: doc.exp,
        departmentId: dept.id,
        deptName: dept.name,
        consultationFee: dept.isEmergency ? 1200 : 800,
        isAvailable: true,
      });

      doctorDocs.push(doctorRecord);
    }
  }

  // 3. Create Sample Appointments for demo
  const sampleAppointments = [
    {
      userId: demoPatient._id,
      patientName: 'Rahul Sharma',
      age: 34,
      gender: 'male',
      mobile: '+91 98765-43210',
      email: 'patient@wecarehospitals.in',
      address: 'B-14, Green Park, New Delhi',
      serviceId: 'opd',
      departmentId: 'cardiology',
      doctorName: 'Dr. Rajesh K. Sharma',
      doctorId: doctorDocs.find((d) => d.name === 'Dr. Rajesh K. Sharma')?._id,
      preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      timeSlot: 'morning',
      status: 'pending',
      claimingScheme: true,
      schemeName: 'Ayushman Bharat (PM-JAY)',
      abhaId: 'ABHA-1234-5678-9012',
    },
    {
      userId: demoPatient._id,
      patientName: 'Rahul Sharma',
      age: 34,
      gender: 'male',
      mobile: '+91 98765-43210',
      email: 'patient@wecarehospitals.in',
      address: 'B-14, Green Park, New Delhi',
      serviceId: 'ct_mri',
      departmentId: 'emergency',
      doctorName: 'Dr. Alok Verma',
      doctorId: doctorDocs.find((d) => d.name === 'Dr. Alok Verma')?._id,
      preferredDate: new Date().toISOString().split('T')[0],
      timeSlot: 'afternoon',
      status: 'confirmed',
      doctorNotes: 'Patient advised to bring previous ECG and blood reports.',
    },
    {
      patientName: 'Sunita Devi',
      age: 52,
      gender: 'female',
      mobile: '+91 98112-33445',
      email: 'sunita.devi@example.com',
      serviceId: 'opd',
      departmentId: 'cardiology',
      doctorName: 'Dr. Rajesh K. Sharma',
      doctorId: doctorDocs.find((d) => d.name === 'Dr. Rajesh K. Sharma')?._id,
      preferredDate: new Date().toISOString().split('T')[0],
      timeSlot: 'morning',
      status: 'completed',
      doctorNotes: 'Blood pressure 130/85. Advised lifestyle modifications and follow up in 2 weeks.',
      prescription: 'Tab. Telmisartan 40mg (1-0-0) x 30 days',
    },
  ];

  await Appointment.insertMany(sampleAppointments);

  console.log(`✅ Database Seed Complete!`);
  console.log(`- ${departments.length} Departments`);
  console.log(`- ${services.length} Services`);
  console.log(`- ${doctorDocs.length} Doctors with user logins (Password: Doctor@123)`);
  console.log(`- Demo Doctor Login: dr.rajeshksharma@wecarehospitals.in (or dr.alokverma@wecarehospitals.in)`);
  console.log(`- Demo Patient Login: patient@wecarehospitals.in (Password: Patient@123)`);
  console.log(`- Demo Admin Login: admin@wecarehospitals.in (Password: Admin@123)`);

  mongoose.connection.close();
};

seed().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
