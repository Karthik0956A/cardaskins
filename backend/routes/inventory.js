import express from 'express';
import * as inventoryController from '../controllers/inventoryController.js';

const router = express.Router();

router.get('/', inventoryController.getMyInventory);
router.get('/:steamId', inventoryController.getInventory);

export default router;

