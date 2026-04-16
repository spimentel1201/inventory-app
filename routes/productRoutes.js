const express           = require('express');
const authMiddleware    = require('../middleware/authMiddleware');
const { upload }        = require('../middleware/upload');
const productController = require('../controllers/productController');

const router = express.Router();

router.use(authMiddleware);

router.get ('/create',     productController.getCreate);
router.post('/create',     upload.single('imagen'), productController.postCreate);
router.get ('/edit/:id',   productController.getEdit);
router.post('/edit/:id',   upload.single('imagen'), productController.postEdit);
router.post('/delete/:id', productController.destroy);
router.get ('/',           productController.index);

module.exports = router;
