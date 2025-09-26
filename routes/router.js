const express= require("express")
const router=express.Router()
const {createComment}= require("../controller/commentController")
const {createPost}=require("../controller/postController")
const {getAllPost}=require("../controller/postController")
const {likePost,unLike}=require("../controller/likeController")


// to check which route not working properly
// console.log("createPost =", createPost);
// console.log("getAllPost =", getAllPost);
// console.log("createComment =", createComment);
// console.log("likePost =", likePost);

//mapping create
router.post("/comments/create",createComment)   
router.post("/post/create",createPost)
router.get("/post/get",getAllPost)
router.post("/likes/like",likePost)
router.post("/likes/unlike",unLike)

module.exports=router