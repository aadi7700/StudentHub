// backend/routes/userRoutes.js
import express from 'express';
import bcrypt from 'bcryptjs';       // ✅ use bcryptjs for ESM compatibility
import jwt from 'jsonwebtoken';
import User from '../models/users.js'; // make sure this path is correct

const router = express.Router();

// ✅ Helper function to generate JWT
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET || 'your_secret_key', // fallback if .env not set
    { expiresIn: '7d' }
  );
};

// ✅ Combined Login / Register endpoint
router.post('/login', async (req, res) => {
  const { name, email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password' });
  }

  try {
    let user = await User.findOne({ email });

    // If user doesn't exist → register
    if (!user) {
      if (!name || name.trim() === '') {
        return res.status(400).json({ message: 'Name is required for new users' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      user = new User({
        name: name.trim(),
        email,
        password: hashedPassword,
      });

      await user.save();

      const token = generateToken(user);

      return res.status(201).json({
        message: '✅ New user created and logged in',
        token,
        user: {
           name: user.name,
          email: user.email,
        },
      });
    }

    // If user exists → login
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: '❌ Invalid password' });
    }

    const token = generateToken(user);

    return res.status(200).json({
      message: '✅ User logged in',
      token,
      user: {
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: '❌ Server error' });
  }
});

export default router;

