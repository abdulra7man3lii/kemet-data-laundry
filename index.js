require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const laundryRoutes = require('./src/routes/laundryRoutes');

const app = express();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
});

// Middleware
app.use(helmet());
app.use(limiter);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/laundry', laundryRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'Data Laundry Service is Online' });
});

const PORT = process.env.DATA_LAUNDRY_PORT || 4002;
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Data Laundry Service listening on 127.0.0.1:${PORT}`);
});
