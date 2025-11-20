const mongoose  = require("mongoose")

const connectDB = async ()=>{
    const connect = await mongoose.connect(process.env.MONGO_URI)
    
    try {
    console.log("db connection succesfull !!")       
    } catch (error) {
         console.log("error in Db connection!!",  error.message)
    }
}

module.exports = connectDB                                          