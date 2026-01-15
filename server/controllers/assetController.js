const pool = require("../db");

exports.getAssets = async (req, res) => {
  const assets = await pool.query(
    "SELECT * FROM assets WHERE user_id=$1",
    [req.user.id]
  );
  res.json(assets.rows);
};

exports.addAsset = async (req, res) => {
  const { name, value } = req.body;
  await pool.query(
    "INSERT INTO assets(name, value, user_id) VALUES($1, $2, $3)",
    [name, value, req.user.id]
  );
  res.json({ message: "Asset added" });
};
