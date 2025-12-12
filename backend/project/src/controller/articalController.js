const Artical = require("../modal/articalModal");
//list
exports.getartical = async (req, res)=>{
    try {
        const arical = await Artical.find();
        res.json(arical);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}//single value
exports.detailartical = async (req, res)=>{
    try {
    const id = req.params.id; // ✅ Correct usage
    const article = await Artical.findById(id); // ✅ Ensure model name is correct

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(article);
  } catch (error) {
    console.error(error); // ✅ Helpful for debugging
    res.status(500).json({ message: "Server Error" });
  }

}//post karne ke liye
exports.createartical = async (req, res)=>{
    try {
        const artical = await new Artical(req.body);
        await artical.save();
        res.status(201).json({massage:"Artical create sucessfully"})
    } catch (error) {
        res.status(501).json({massage:"Error"})
    }
}//update ke liye
exports.updateartical = async (req, res)=>{
    try {
        const id = req.params.id;
        const artical = await Artical.findByIdAndUpdate(id,req.body);
        res.json(artical);
        console.log(artical);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}//delete ke liye
exports.deleteartical = async (req, res)=>{
    try {
        const id = req.params.id ;
        const artical = await Artical.findByIdAndDelete(id);
        res.json(artical);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}
exports.cetegory_artical = async (req, res) =>{
    try {

        const artical = await Artical.find({categories:req.params.cetegoryname});
        res.json(artical);
        console.log(artical);
    } catch (error) {
         res.status(501).json({massage:"Error"});
         console.log(error);
    }
}
exports.uploadimage = async (req, res) =>{
    try {
        const {reporter,title,content,categories,author,language,tags,datePublished,image}=req.body
        const aa = new Artical({
            image:req.file.path,
            reporter,
            title,
            content,
            categories,
            author,
            language,
            tags,
            datePublished
            
            
        })
        const artical = await aa.save();
        
        res.json(artical);
    } catch (error) {
         res.status(501).json({massage:"Error"});
         console.log(error);
    }
}
exports.reporter_key = async (req, res) =>{
    try {

        const artical = await Artical.find({reporter:req.params.repkey});
        res.json(artical);
        console.log(artical);
    } catch (error) {
         res.status(501).json({massage:"Error"});
         console.log(error);
    }
}