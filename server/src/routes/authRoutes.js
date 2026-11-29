import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, logout, getMe, updatePreferences } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post(
  '/register',
  [
    body('fullName').trim().isLength({ min: 2, max: 100 }).withMessage('Nombre entre 2 y 100 caracteres'),
    body('email').isEmail().normalizeEmail().withMessage('Email válido requerido'),
    body('password').isLength({ min: 8 }).withMessage('Mínimo 8 caracteres').matches(/[A-Z]/).withMessage('Al menos una mayúscula').matches(/[a-z]/).withMessage('Al menos una minúscula').matches(/[0-9]/).withMessage('Al menos un número'),
  ],
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Email válido requerido'),
    body('password').notEmpty().withMessage('Contraseña requerida'),
  ],
  login
);

router.post('/logout', logout);

router.get('/me', authenticate, getMe);

router.patch('/preferences', authenticate, updatePreferences);

export default router;