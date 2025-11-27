const multer  = require('multer')

const storage = multer.diskStorage({
  destination : (req,file,cb) => {
    cb(null,"uploads/")
  },
  filename : (req,file,cb) => {
    const uniqueName = Math.floor(Math.random()*999)
    cb(null, uniqueName + file.originalname)
  }
})

const upload = multer({ storage: storage })

module.exports = upload

