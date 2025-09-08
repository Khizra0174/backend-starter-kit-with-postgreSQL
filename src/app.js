const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middlewares/errorHandler');
const authRoutes = require('./routes/authRoutes');

app.use(express.json())
app.use('/api/users', userRoutes);
app.use('/api/auth',authRoutes);
app.use(errorHandler);

module.exports = app;