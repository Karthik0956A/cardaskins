import express from 'express';
import * as nftController from '../controllers/nftController.js';

const router = express.Router();

router.post('/mint', nftController.mintNFT);
router.post('/list', nftController.listForSale);
router.get('/listing/:listingId', nftController.getListing);
router.post('/buy/:listingId', nftController.buyNFT);

export default router;

