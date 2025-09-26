const Post=require("../model/post")
const Like=require("../model/likes")

exports.likePost=async(req,res)=>{
    try{
        const {post,user}=req.body;
        const like=new Like({
            post,user
        });
        const savedLike= await like.save();

        //update the like collection basis on this
        const updatedPost= await Post.findByIdAndUpdate(post,{$push : {comments: savedComment._id}},{new:true}).populate("likes").exec()
        
            res.status(200).json({
                sucess:true,
                data:comment
            })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:"failed "
        })
    }
}

exports.unLike=async (req,res) => {
    try{
        const {post,like}=req.body;
        const deleteLiked= await like.findOneAndDelete({post:post,_id:id});
        const updatedPost=await Post.findByIdAndUpdate(post,{$pull:{like:deleteLiked._id}},{new :true})
        res.send(200).json({
            post:updatedPost
        })
    }
    catch(err){
          res.status(500).json({
            success:false,
            message:"failed "
        })
    }
}

