const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rotas públicas ou protegidas
// Listar todos os produtos (protegida para demonstrar uso de token na requisição, mas poderia ser pública)
router.get('/', authMiddleware, productController.getProducts);

// Buscar produto por ID
router.get('/:id', authMiddleware, productController.getProductById);

// Criar produto (requer autenticação)
router.post('/', authMiddleware, productController.createProduct);

// Atualizar produto (requer autenticação, verificação de dono/admin é feita no controller)
router.put('/:id', authMiddleware, productController.updateProduct);

// Deletar produto (requer autenticação, verificação de dono/admin é feita no controller)
router.delete('/:id', authMiddleware, productController.deleteProduct);

module.exports = router;
