import express from 'express';
import {
    createProduct,
    getProducts,
    createProducts,
    updateProduct,
    updateManyProducts,
    replaceProduct,
    deleteProduct,
    deleteManyProducts
} from '../controllers/productsController.js';

const router = express.Router();

router.post('/', createProduct);
router.get('/', getProducts);
router.post('/bulk', createProducts);
router.patch('/update-many', updateManyProducts);
router.patch('/:name', updateProduct);
router.put('/:name', replaceProduct);
router.delete('/bulk', deleteManyProducts);
router.delete('/:name', deleteProduct);


export default router;