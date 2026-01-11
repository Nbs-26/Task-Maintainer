const User = require('../models/user.model');
const { validationResult } = require('express-validator');

const {
  generateAccessToken,
  generateRefreshToken
} = require('../utils/token.util');

function isValidEmail(email) {
  // A common regex pattern for basic email validation
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

exports.register = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password, firstName, lastName } = req.body;

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid Email Address" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Minimum length must be 6" });
    }

    if (!firstName || !lastName) {
      return res.status(400).json({ message: "First Name and Last Name are required" });
    }

    const existingUser = await User.findOne({ email });
    console.log(existingUser);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ email, password, firstName, lastName });

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    console.log(user);
    if (!user)
      return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = generateAccessToken({
      userId: user._id,
      role: user.role
    });

    const refreshToken = generateRefreshToken({
      userId: user._id
    });

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict'
    });

    res.json({ accessToken });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.sendStatus(401);

    const user = await User.findOne({ refreshToken: token });
    if (!user) return res.sendStatus(403);

    const accessToken = generateAccessToken({
      userId: user._id,
      role: user.role
    });

    res.json({ accessToken });
  } catch (error) {
    console.error("RefreshToken Error:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.logout = async (req, res) => {
  try {
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ message: error.message });
  }
};