const express = require("express")
const { registerUser, loginUser, privateController } = require("../controller/userController")
const protect = require("../middleware/authMiddleware")

const router = express.Router()

// method : post
// Desc : register user
//Endpoint : /api/auth/register
router.post("/register",registerUser)


// method : post
// Desc : login user
//Endpoint : /api/auth/login
router.post("/login",loginUser)
router.post("/private",protect,privateController)

module.exports = router