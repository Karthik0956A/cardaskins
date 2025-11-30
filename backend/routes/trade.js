import express from 'express';
import * as tradeController from '../controllers/tradeController.js';

const router = express.Router();

router.post('/', tradeController.createTrade);
router.post('/buy', tradeController.buyItem);
router.get('/marketplace', tradeController.getMarketplace);
router.get('/:tradeId', tradeController.getTrade);
router.get('/my-trades', tradeController.getMyTrades);

export default router;

