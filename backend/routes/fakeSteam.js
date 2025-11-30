import express from 'express';
import * as fakeSteamController from '../controllers/fakeSteamController.js';

const router = express.Router();

// GET /fake-steam/inventory - Get fake Steam inventory for user
router.get('/inventory', fakeSteamController.getInventory);

export default router;

