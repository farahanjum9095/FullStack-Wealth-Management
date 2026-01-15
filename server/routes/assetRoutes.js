const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getAssets, addAsset } = require("../controllers/assetController");

router.get("/", auth, getAssets);
router.post("/", auth, addAsset);

module.exports = router;
