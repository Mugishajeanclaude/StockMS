const router = require("express").Router();
const controller = require("../controllers/stockoutController");

router.post('/', controller.createStockOut);
router.get('/', controller.getStockOut);
router.delete('/:id', controller.deleteStockOut);

module.exports = router;