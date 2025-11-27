const express = require('express')
const connectDB = require('./config/dbconfig')
const upload = require('./middleware/imageMiddleware')
require("dotenv").config()


const app = express()
const PORT = process.env.PORT || 5000


// db connection
connectDB()   

// body parser middleware
app.use(express.json())
app.use(express.urlencoded())


// Home Route
app.get("/", (req, res) => {
  res.json({
    msg : "Welcome to Blog API 🚀"
  })
});

// app.post('/profile', upload.single('blogImage'), function (req, res, next){
//   console.log(req.file)
//   res.send("profile uploaded")
// })

// blog_routes
app.use("/api/blogs/" ,require("./routes/blogroutes"))

// Auth_Routes
app.use("/api/auth/", require("./routes/userRoutes"))

app.listen(PORT, ()=>{
    console.log(`server is running = ${PORT}`)
})