const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const authRouter = require('./routes/auth');
const itemsRouter = require('./routes/items');
const billsRouter = require('./routes/bills');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(bodyParser.json());

app.use('/api/auth', authRouter);
app.use('/api/items', itemsRouter);
app.use('/api/bills', billsRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
