import express from 'express';
import * as userController from '../controllers/userController.js';

const router = express.Router();

// POST /user/wallet - Connect wallet to user account
// Note: Wallet/blockchain integration is not implemented yet - placeholder route
router.post('/wallet', userController.connectWallet);

export default router;

