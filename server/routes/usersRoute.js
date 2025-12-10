import express from 'express';
import userController from '../controllers/usersController.js';

const router = express.Router();

//all routes are here

router.get('/users', userController.getAllUsers);
router.post('/users', userController.createUser);
router.get('/users/single/:id', userController.getSingleUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);
export default router;