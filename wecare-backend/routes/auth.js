const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Doctor = require("../models/Doctor");

const router = express.Router();

function createToken(user, doctor = null) {
  return jwt.sign(
    {
      userId: user._id,
      role: user.role,
      email: user.email,
      doctorId: doctor ? doctor._id : null,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );
}

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role = "patient", departmentId, deptName, title, qual, exp } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "An account already exists with this email.",
      });
    }

    const assignedRole = ["patient", "doctor", "admin"].includes(role) ? role : "patient";
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: assignedRole,
    });

    let doctor = null;
    if (assignedRole === "doctor") {
      doctor = await Doctor.create({
        userId: user._id,
        name: user.name,
        email: normalizedEmail,
        title: title || "Consultant Physician",
        qual: qual || "MBBS, MD",
        exp: exp || "5+ Yrs Exp",
        departmentId: departmentId || "general",
        deptName: deptName || "General Medicine",
      });
    }

    res.status(201).json({
      message: "Account created successfully.",
      token: createToken(user, doctor),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        doctor: doctor ? {
          id: doctor._id,
          title: doctor.title,
          deptName: doctor.deptName,
          departmentId: doctor.departmentId,
        } : null,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Could not create account: " + err.message });
  }
});

router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    let doctor = null;
    if (user.role === "doctor") {
      doctor = await Doctor.findOne({
        $or: [{ userId: user._id }, { email: user.email }],
      });
    }

    res.json({
      message: "Signed in successfully.",
      token: createToken(user, doctor),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        doctor: doctor ? {
          id: doctor._id,
          title: doctor.title,
          deptName: doctor.deptName,
          departmentId: doctor.departmentId,
          isAvailable: doctor.isAvailable,
        } : null,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Could not sign in." });
  }
});

module.exports = router;