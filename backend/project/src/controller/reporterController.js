const Reporter = require("../modal/reporterModal");
//list
exports.getreporter = async (req,res) =>{
    try {
        const reporter = await Reporter.find();
        res.json(reporter);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}
//detail
exports.detailreporter = async (req,res) =>{
    try {
        const id = req.params.id;
        const reporter = await Reporter.findById(id);
         if (!reporter) {
      return res.status(404).json({ message: "Article not found" });
     
    }
     res.json(reporter);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}
//post
exports.createreporter = async (req,res) =>{
    try {
        const reporter = await Reporter.create(req.body)
       // await reporter.save()
       console.log(reporter);
        res.status(201).json({massage:"reporter create sucessfully"})
        console.log(req.body);
    } catch (error) {
        res.status(501).json({massage:"Error"})
    }
}
//update
exports.updatereporter = async (req,res) =>{
    try {
        const id = req.params.id;
        const reporter = await Reporter.findByIdAndUpdate(id,req.body);
        res.json(reporter);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}
//delete
exports.deletereporter = async (req,res) =>{
    try {
        const id = req.params.id;
        const reporter = await Reporter.findByIdAndDelete(id);
        res.json(reporter);
    } catch (error) {
         res.status(501).json({massage:"Error"})
    }
}