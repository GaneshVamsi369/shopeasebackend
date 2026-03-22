const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  getCategories,
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

router.get('/categories', getCategories);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, createProduct);

module.exports = router;
