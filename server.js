const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const employeeRoutes = require('./routes/employeeRoutes');
const authRoutes = require('./routes/authRoutes');

dotenv.config();
const app = express();

// Allowed origins
const allowedOrigins = process.env.CLIENT_URL;
console.log("Allowed Origins:", allowedOrigins);

// CORS middleware
const corsOptions = {
    origin: allowedOrigins,
   methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
    optionsSuccessStatus: 204,
};
app.use(cors(corsOptions));

// JSON middleware
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/employee', employeeRoutes);
app.use('/api/users', authRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));