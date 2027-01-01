
const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const blogRoutes = require('./routes/blogRoutes')

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.use('/api/blogs', blogRoutes)

app.get('/', (req, res) => {
    res.send('NEXORA Blog API is running!')
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
