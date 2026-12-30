const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Connect MongoDB
connectDB()

// Test route
app.get('/', (req, res) => {
    res.send('NEXORA Blog API is running!')
})

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
