const mongoose = require("mongoose");
const articalSchema = new mongoose.Schema({
    reporter:{type:mongoose.Schema.Types.ObjectId,ref:"Reporter",required:true},
    title:{type:String},
    content:{type:String},
    categories:{type:String},
    author:{type:String},
    language:{type:String},
    tags:{type:String},
    datePublished:{type:String},
    image:{type:String}  

})
module.exports=mongoose.model("Artical",articalSchema);