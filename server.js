const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json()); // للسماح بقراءة البيانات المرسلة
app.use(cors());         // للسماح للموقع بالتواصل مع المتصفح

// الربط مع قاعدة البيانات
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("تم الاتصال بالمخزن الرقمي بنجاح"))
  .catch(err => console.log("فشل الاتصال:", err));

// تفعيل روابط المنتجات
app.use('/api/products', require('./routes/productRoutes'));

app.listen(5000, () => console.log("الموقع يعمل الآن على المنفذ 5000"));