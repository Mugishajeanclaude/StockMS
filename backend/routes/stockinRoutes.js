const router = require("express").Router();
const controller = require("../controllers/stockinController");

router.post('/', controller.createStockIn);
router.get('/', controller.getStockIn);
router.delete('/:id', controller.deleteStockIn);

module.exports = router;