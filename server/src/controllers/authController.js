import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { validationResult } from 'express-validator';

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const setTokenCookie = (res, token) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
};

const clearTokenCookie = (res) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie('token', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
  });
};

export const register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { fullName, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: 'El email ya está registrado' });
    }

    const user = await User.create({
      fullName,
      email,
      passwordHash: password,
      role: 'student',
    });

    const token = generateToken(user._id);
    setTokenCookie(res, token);

    return res.status(201).json({
      success: true,
      message: 'Registro exitoso',
      user: user.toPublicJSON(),
      token,
    });
  } catch (error) {
    console.error('Register error:', error);
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'El email ya está registrado' });
    }
    res.status(500).json({ success: false, message: 'Error en el registro' });
  }
};

export const login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }

    if (user.status === 'suspended') {
      return res.status(403).json({ success: false, message: 'Tu cuenta está suspendida. Contacta al administrador.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }

    const token = generateToken(user._id);
    setTokenCookie(res, token);

    return res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      user: user.toPublicJSON(),
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Error en el inicio de sesión' });
  }
};

export const logout = async (req, res) => {
  try {
    clearTokenCookie(res);
    res.json({ success: true, message: 'Sesión cerrada correctamente' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ success: false, message: 'Error al cerrar sesión' });
  }
};

export const getMe = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'No autenticado' });
    }
    res.json({ success: true, user: req.user.toPublicJSON() });
  } catch (error) {
    console.error('GetMe error:', error);
    res.status(500).json({ success: false, message: 'Error al obtener usuario' });
  }
};

export const updatePreferences = async (req, res) => {
  try {
    const { preferLsm, preferCc, preferHighContrast } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          'preferences.preferLsm': preferLsm,
          'preferences.preferCc': preferCc,
          'preferences.preferHighContrast': preferHighContrast,
        },
      },
      { new: true, runValidators: true }
    ).select('-passwordHash');

    res.json({ success: true, user: user.toPublicJSON() });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ success: false, message: 'Error al actualizar preferencias' });
  }
};