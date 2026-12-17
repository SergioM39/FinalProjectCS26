const express = require('express')
const cors = require('cors')
require('dotenv').config()
const connectToDatabase = require('./src/services/DataBase')
const userRoutes = require('./src/routes/userRoutes')
const newsRoutes = require('./src/routes/newsRoutes')
const loginRoutes = require('./src/routes/loginRoutes')
const app = express()

app.use(express.json())
app.use(cors())

connectToDatabase()
.then(() => {
    app.listen(3000, () => {
      console.log("Server is running on http://localhost:3000");
    });
  })
  .catch(() => {
    process.exitCode = 1;
  });
  
app.use('/api', userRoutes)
app.use('/api', newsRoutes)
app.use('/api', loginRoutes)