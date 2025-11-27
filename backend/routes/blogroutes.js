const express = require('express')
const { getdata, adddata, deletedata, updatedata, getDataByid } = require('../controller/blogcontroller')
const protect = require('../middleware/authMiddleware')
const upload = require('../middleware/imageMiddleware')

const router = express.Router()
// method : get
// Desc : get All Blogs
//Endpoint : /api/blogs/
router.get("/",getdata)

// method : get
// Desc : get Single Blogs
//Endpoint : /api/blogs/:id
router.get("/:id",getDataByid)  

// method : post
// Desc :  add Blogs
//Endpoint : /api/blogs/
router.post("/",protect,upload.single('blogImage'),adddata)

// method : delete
// Desc : delete single blog
//Endpoint : /api/blogs/:id
router.delete("/:id",protect,deletedata)


// method : put
// Desc : update blog
//Endpoint : /api/blogs/:id
router.put("/:id",protect,updatedata)


module.exports = router