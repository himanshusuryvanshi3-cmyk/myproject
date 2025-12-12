const express = require("express");
const app = express();
const mongoose =require("mongoose");
const cors = require("cors");
const artical = require("./src/route/articalRoute");
const reporter = require("./src/route/reporterRoute");

app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/alpro")
.then(()=>{
    console.log("datbase connect")
})
.catch((error)=>{
    console.error("error", error )
})

app.use("/artical",artical);
app.use("/reporter",reporter);
const PORT = 8000;
app.listen(PORT,()=>{
    console.log(`PORT server start on ${PORT}`);
})
