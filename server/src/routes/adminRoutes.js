import { Router } from 'express';
import { body, param } from 'express-validator';
import { listUsers, toggleUserStatus, changeUserRole, deleteUser } from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/users', authorize('admin', 'moderator'), listUsers);

router.patch(
  '/users/:userId/status',
  authorize('admin', 'moderator'),
  [param('userId').isMongoId().withMessage('ID de usuario inválido'), body('status').isIn(['active', 'suspended']).withMessage('Estado inválido')],
  toggleUserStatus
);

router.patch(
  '/users/:userId/role',
  authorize('admin'),
  [param('userId').isMongoId().withMessage('ID de usuario inválido'), body('role').isIn(['student', 'moderator', 'admin']).withMessage('Rol inválido')],
  changeUserRole
);

router.delete(
  '/users/:userId',
  authorize('admin'),
  [param('userId').isMongoId().withMessage('ID de usuario inválido')],
  deleteUser
);

export default router;