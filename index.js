require('dotenv').config();
const express = require('express');
const cors = require('cors');
const laundryRoutes = require('./src/routes/laundryRoutes');

const app = express();

// Middleware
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
app.listen(PORT, () => {
    console.log(`Data Laundry Service listening on port ${PORT}`);
});
