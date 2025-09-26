const Post=require("../model/post")

exports.createPost=async(req,res)=>{
    try{
        const {title,body}=req.body;
        const post= new Post({
            title,body
        })
        const savePost= await post.save();
        res.status(200).json({
            message:"saved"
        })
    }
    catch{
        res.status(500).json({
            message:"failed"
        })
    }
}
exports.getAllPost= async(req,res)=>{
   try{
     const post= await Post.find().populate("likes").populate("comments").exec();
    res.status(200).json({
        post,
    })
   }
   catch{
      res.status(500).json({
            message:"failed"
        })
   }

}