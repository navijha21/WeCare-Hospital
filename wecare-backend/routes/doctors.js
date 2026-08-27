const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const Department = require('../models/Department');
const Appointment = require('../models/Appointment');
const { requireAuth, requireDoctorOrAdmin } = require('../middleware/auth');

// Helper to find Doctor profile for authenticated user
async function getDoctorForUser(user) {
  let doctor = null;
  if (user.doctorId) {
    doctor = await Doctor.findById(user.doctorId);
  }
  if (!doctor && user.userId) {
    doctor = await Doctor.findOne({ userId: user.userId });
  }
  if (!doctor && user.email) {
    doctor = await Doctor.findOne({ email: user.email.toLowerCase() });
  }
  return doctor;
}

// GET /api/doctors -> all doctors from database (with department filter)
router.get('/', async (req, res) => {
  try {
    const { department } = req.query;
    const query = {};
    if (department && department !== 'all') {
      query.departmentId = department;
    }

    let doctors = await Doctor.find(query).sort({ name: 1 });

    // Fallback: If Doctor collection is not yet populated, read from Department collection
    if (doctors.length === 0) {
      const deptQuery = department && department !== 'all' ? { slug: department } : {};
      const departments = await Department.find(deptQuery);
      doctors = departments.flatMap((dept) =>
        dept.doctors.map((doc) => ({
          name: doc.name,
          title: doc.title,
          qual: doc.qual,
          exp: doc.exp,
          deptName: dept.name,
          departmentId: dept.slug,
          isAvailable: true,
        }))
      );
    }

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/doctors/me -> Doctor profile & overview stats
router.get('/me', requireAuth, requireDoctorOrAdmin, async (req, res) => {
  try {
    const doctor = await getDoctorForUser(req.user);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found.' });
    }

    // Calculate appointment statistics
    const doctorQuery = {
      $or: [
        { doctorId: doctor._id },
        { doctorName: new RegExp(`^${doctor.name.replace('Dr. ', '')}`, 'i') },
        { doctorName: doctor.name },
      ],
    };

    const allAppointments = await Appointment.find(doctorQuery);
    const todayStr = new Date().toISOString().split('T')[0];

    const stats = {
      total: allAppointments.length,
      pending: allAppointments.filter((a) => a.status === 'pending').length,
      confirmed: allAppointments.filter((a) => a.status === 'confirmed').length,
      completed: allAppointments.filter((a) => a.status === 'completed').length,
      cancelled: allAppointments.filter((a) => a.status === 'cancelled').length,
      todayCount: allAppointments.filter((a) => a.preferredDate === todayStr).length,
    };

    res.json({
      doctor,
      stats,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/doctors/my-appointments -> Appointments assigned to this doctor
router.get('/my-appointments', requireAuth, requireDoctorOrAdmin, async (req, res) => {
  try {
    const doctor = await getDoctorForUser(req.user);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found.' });
    }

    const { status, date } = req.query;
    const filter = {
      $or: [
        { doctorId: doctor._id },
        { doctorName: new RegExp(`^${doctor.name.replace('Dr. ', '')}`, 'i') },
        { doctorName: doctor.name },
      ],
    };

    if (status && status !== 'all') {
      filter.status = status;
    }
    if (date) {
      filter.preferredDate = date;
    }

    const appointments = await Appointment.find(filter).sort({ preferredDate: 1, createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/doctors/appointments/:id/status -> Doctor updates appointment status & clinical notes
router.patch('/appointments/:id/status', requireAuth, requireDoctorOrAdmin, async (req, res) => {
  try {
    const { status, doctorNotes, prescription } = req.body;

    if (!['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid appointment status.' });
    }

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    appointment.status = status;
    if (doctorNotes !== undefined) appointment.doctorNotes = doctorNotes;
    if (prescription !== undefined) appointment.prescription = prescription;

    await appointment.save();

    res.json({
      message: `Appointment marked as ${status}.`,
      appointment,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/doctors/me/availability -> Toggle doctor online availability
router.patch('/me/availability', requireAuth, requireDoctorOrAdmin, async (req, res) => {
  try {
    const doctor = await getDoctorForUser(req.user);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found.' });
    }

    const { isAvailable } = req.body;
    doctor.isAvailable = typeof isAvailable === 'boolean' ? isAvailable : !doctor.isAvailable;
    await doctor.save();

    res.json({
      message: `Availability updated to ${doctor.isAvailable ? 'Online / Available' : 'Offline / Away'}.`,
      doctor,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
