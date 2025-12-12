const express = require("express");
const router=express.Router();
const path =require("path");
const multer = require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/new')
  },
  filename: function (req, file, cb) {
  //  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname)) // File name

  }
})

const upload = multer({ storage: storage })
const {getartical,detailartical,createartical,updateartical,deleteartical,cetegory_artical,uploadimage,reporter_key}=require("../controller/articalController");
router.get("/listartical", getartical);
router.get("/singlevalue/:id",detailartical);
router.post("/postartical",createartical);
router.put("/updateartical/:id",updateartical);
router.delete("/deleteartical/:id",deleteartical);
router.get("/filtercetegory/:cetegoryname",cetegory_artical);
router.post("/uploadimage",upload.single("image"),uploadimage);
router.get("/objid/:repkey",reporter_key);



module.exports = router;