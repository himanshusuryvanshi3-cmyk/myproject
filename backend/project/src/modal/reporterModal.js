const mongoose = require("mongoose");
const reporterSchema = new mongoose.Schema({
    name:{type:String},
    phoneNumber:{type:String},
    emailId:{type:String},
    password:{type:String},
    city:{type:String},
    userType:{type:String}
})



module.exports=mongoose.model("Reporter",reporterSchema);