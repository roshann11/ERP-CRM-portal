import { Router } from 'express';
import { getProducts, getProductById, createProduct, updateProduct, getStockMovements } from '../controllers/product.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.get('/', getProducts);
router.get('/stock-movements', getStockMovements);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);

export default router;
