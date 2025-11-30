import express from 'express';
import * as memeController from '../controllers/memeController.js';

const router = express.Router();

router.get('/', memeController.getMemes);

export default router;

