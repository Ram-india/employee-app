const express = require('express');
const app = express();
const mongoose = require('mongoose');
app.use(express.json());
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const employeeRoutes = require('./routes/employeeRoutes');
const authRoutes = require('./routes/authRoutes');


dotenv.config();

//  Middleare to parse JSON requests    
app.use(bodyParser.json());

// Connect to MongoDB
connectDB();

// Routes

app.use('/api/employee', employeeRoutes);
app.use('/api/users', authRoutes);




app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on port ${process.env.PORT || 5000}`);
});