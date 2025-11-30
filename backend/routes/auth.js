import express from 'express';
import * as authController from '../controllers/authController.js';

const router = express.Router();

// POST /auth/login - Main login endpoint (Steam mock)
router.post('/login', authController.mockSteamLogin);

// Keep existing routes for backward compatibility
router.post('/steam/login', authController.mockSteamLogin);
router.post('/wallet/connect', authController.connectWallet);
router.get('/me', authController.getCurrentUser);

export default router;

