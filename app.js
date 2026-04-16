require('dotenv').config();

const express      = require('express');
const cookieParser = require('cookie-parser');
const path         = require('path');

const authRoutes    = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', authRoutes);
app.use('/', productRoutes);

app.use((_req, res) => {
  res.status(404).render('404');
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
