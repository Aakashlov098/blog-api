const  mongoose  = require("mongoose");

const BlogSchema = mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    author : {
        type : String,
        required : true
    },
    Ispublic : {
        type : Boolean,
        default : false
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    name: {
        type: String
    },
    blogImage : {
        type : String,
        required : true
    }
},
{
    timestamps : true
})

module.exports = mongoose.model('Blog', BlogSchema)