const jwt = require("jsonwebtoken")
const User = require("../Modals/userSchema")
const protect = async (req,res,next)=>{

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        const token = req.headers.authorization.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        const user = await User.findById(decoded.id).select("-password")
        req.user = user
        next()
    }
    else{
        res.status(401).json({
            msg : "This Is Protected Routes!!"
        })
    }
   }

module.exports = protect