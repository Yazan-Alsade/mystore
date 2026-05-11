const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// 1. رابط لعرض البضاعة للزبائن (يخفي سعر التكلفة تلقائياً)
router.get('/all', async (req, res) => {
  const products = await Product.find().select('-purchasePrice');
  res.json(products);
});

// 2. رابط لإضافة بضاعة جديدة للمحل
router.post('/add', async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.send("تم إضافة الصنف للمخزن بنجاح");
});
// 3. رابط حذف منتج نهائياً باستخدام الـ ID الخاص به
router.delete('/delete/:id', async (req, res) => {
    try {
      await Product.findByIdAndDelete(req.params.id);
      res.send("تم حذف الصنف من المخزن");
    } catch (err) {
      res.status(500).send("خطأ في الحذف");
    }
  });

module.exports = router;