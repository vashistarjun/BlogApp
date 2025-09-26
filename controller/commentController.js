const Post=require("../model/post")
const Comment=require("../model/comments");
const comments = require("../model/comments");

exports.createComment=async(req,res)=>{

    try{
        //fetch data from body
        const {post,user,body}=req.body;
        const comment= new Comment({
            post,user,body
        })
        //save data to database
        const saveComment= await Comment.save();

        //find the post by id and comment in commentArray of that post
        const updatedPost= await Post.findByIdAndUpdate(post,{$push : {comments: savedComment._id}},{new:true})
            .populate("comments")
            .exec();

            res.status(200).json({
                sucess:true,
                data:comment
            })
            }
    catch(err){
         res.status(500).json({
            success:false,
            data:err,
            message:"failed "
        })
    }
}