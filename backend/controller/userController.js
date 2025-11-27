const user = require("../Modals/userSchema")
const becrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const registerUser = async(req,res)=> {

    // check if all fileds are filled
    const {name , email, password} = req.body 

    console.log(req.body)

    if(!name || !email || !password){
        res.status(400),
        res.json({
            msg : "Please Fill All Detail's..."
        })
    }

    // to hash password
    const salt = await becrypt.genSalt(10)
    const hashedPassword = await becrypt.hash(password,salt)

    // check if user already exist

    const userExist = await user.findOne({email : email})

    if(userExist){
        res.status(400).json({
            msg : "User Already Exist..."
        })
    }

    // create user 

    const newUser = await user.create({name,email,password : hashedPassword})

    if(!newUser){
        res.status(400),
        res.json({
            msg : "User Not Created..."
        })
    }

    res.status(201).json({
        _id : newUser._id,
        name : newUser.name,
        email : newUser.email,
        token : generateToken(newUser._id)
    })

}
 
const loginUser = async(req,res)=>{
    
    // check if details are full filled
    const {email, password} = req.body

    if(!email || !password){
        res.status(400).json({
            msg :  "Please Fill All Deatils..."
        })
    }
     

    const newuser  = await user.findOne({email : email}) 
    
    if(newuser && await becrypt.compare(password,newuser.password)){
        res.status(200).json({
             _id : newuser._id,
             name : newuser.name,
             email : newuser.email,
             token : generateToken(newuser._id)
        })  
    }
    else{
        res.status(401).json({
            msg : "Invalid Credentails"
        })
    }
}
// generate Token
const generateToken = (id)=>{
    const token = jwt.sign({id : id} , process.env.JWT_TOKEN, {expiresIn : "1d"} )
    return token
}

const privateController = (req,res)=>{
    res.json({
        massage : `Request Made By ${req.user.name}`})
}

module.exports = {registerUser ,loginUser,privateController}