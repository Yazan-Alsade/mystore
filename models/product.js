const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },       // اسم الغرض
  category: { type: String, required: true },   // (كهرباء، صحية، بناء)
  price: { type: Number, required: true },       // سعر البيع للزبون
  purchasePrice: { type: Number, required: true }, // سعر التكلفة (مخفي عن الزبائن)
  stock: { type: Number, required: true },       // الكمية المتوفرة
  description: String,                          // وصف إضافي
});

module.exports = mongoose.model('Product', productSchema);