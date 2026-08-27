const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const { requireAuth, requireAdmin, optionalAuth } = require('../middleware/auth');

// POST /api/appointments -> booking form submits here
router.post('/', optionalAuth, async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.user && req.user.userId) {
      data.userId = req.user.userId;
    }

    // Auto-match doctor from database if doctorId is missing
    if (!data.doctorId && data.doctorName) {
      const cleanDocName = data.doctorName.replace(/^Dr\.\s*/i, '').trim();
      const matchedDoctor = await Doctor.findOne({
        $or: [
          { name: data.doctorName },
          { name: new RegExp(cleanDocName, 'i') },
        ],
      });
      if (matchedDoctor) {
        data.doctorId = matchedDoctor._id;
        if (!data.departmentId) data.departmentId = matchedDoctor.departmentId;
      }
    }

    const appointment = new Appointment(data);
    await appointment.save();
    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/appointments/my-appointments -> patient dashboard to view own appointments
router.get('/my-appointments', requireAuth, async (req, res) => {
  try {
    const filters = [{ userId: req.user.userId }];
    if (req.user.email) {
      filters.push({ email: req.user.email.toLowerCase() });
    }

    const appointments = await Appointment.find({ $or: filters }).sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/appointments/:id/cancel -> patient or admin cancels an appointment
router.patch('/:id/cancel', requireAuth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    // Verify patient owns this appointment (or is admin)
    const isOwner =
      (appointment.userId && appointment.userId.toString() === req.user.userId) ||
      (appointment.email && req.user.email && appointment.email.toLowerCase() === req.user.email.toLowerCase()) ||
      req.user.role === 'admin';

    if (!isOwner) {
      return res.status(403).json({ message: 'Not authorized to cancel this appointment.' });
    }

    if (appointment.status === 'cancelled') {
      return res.status(400).json({ message: 'Appointment is already cancelled.' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.json({
      message: 'Appointment cancelled successfully.',
      appointment,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/appointments -> for admin dashboard
router.get('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
