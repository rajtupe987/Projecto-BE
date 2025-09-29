// routes/itemRoutes.js
const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// @route   GET /api/items
router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// @route   POST /api/items
router.post("/", async (req, res) => {
  const { name } = req.body;
  const newItem = new Item({ name });
  await newItem.save();
  res.status(201).json(newItem);
});

module.exports = router;
