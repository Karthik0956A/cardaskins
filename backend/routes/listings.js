import express from 'express';
import * as listingsController from '../controllers/listingsController.js';

const router = express.Router();

// POST /listings - Create a new listing (escrow simulation)
router.post('/', listingsController.createListing);

// GET /listings/:orderId - Get a specific listing by orderId
router.get('/:orderId', listingsController.getListing);

export default router;

