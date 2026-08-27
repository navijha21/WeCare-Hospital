require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const appointmentsRouter = require('./routes/appointments');
const departmentsRouter = require('./routes/departments');
const doctorsRouter = require('./routes/doctors');
const servicesRouter = require('./routes/services');
const authRouter = require('./routes/auth');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());          // allows your frontend (different origin) to call this API
app.use(express.json());  // lets Express read JSON bodies from fetch()/forms

// Routes
app.use('/api/appointments', appointmentsRouter);
app.use('/api/departments', departmentsRouter);
app.use('/api/doctors', doctorsRouter);
app.use('/api/services', servicesRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.send('WeCare Hospitals API is running 🏥');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
