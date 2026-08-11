import { Router } from 'express';
import { getChallans, getChallanById, createChallan } from '../controllers/challan.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.get('/', getChallans);
router.get('/:id', getChallanById);
router.post('/', createChallan);

export default router;
