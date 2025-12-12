const express = require("express");
const router = express.Router();
const {getreporter,detailreporter,createreporter,updatereporter,deletereporter}=require("../controller/reporterController");
router.get("/listreporter",getreporter);
router.get("/singlereporter/:id",detailreporter);
router.post("/postreporter",createreporter);
router.put("/updatereporter/:id",updatereporter);
router.delete("/deletereporter/:id",deletereporter);

module.exports =router;
