const express=require('express');
const app=express();
const PORT=3000;
const db=require('../models')

app.use(express.json())



//USER
const userRouter=require('../routes/user.routes')
app.use('/users',userRouter)

//POSTS
const postRouter=require('../routes/post.routes')
app.use('/users/:id/posts',postRouter)


//COMMENTS
const commnetRouter=require('../routes/comments.routes')
app.use('/users/:id/posts/:postId/comments',commnetRouter)

// LIKES

const likeRouter=require('../routes/like.routes')
app.use('/users/:id/posts/:postId/likes',likeRouter)




app.listen(PORT,()=>{
    console.log ("Server is running on port:3000")
})









/*
app.get('/users',(async(req,res)=>{
    try{
        const user=await db.User.findAll();
        if(user.length>0)
            res.json(user)
        else
            res.json({messaage:"There is no user available"})
        res.json(user);
    }
    catch{
        return res.status(500).json({message:"SERVER ERROR"})
    }
}))
app.get('/users/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.id);
        if(!user)
            return res.status(404).json({message:"User isn't found"})
        res.json(user)
    }
    catch{
        res.status(500).json({meassage:"SERVER ERRROR"})
    }
}))

app.post('/users',(async(req,res)=>{
    // const{firstName,lastName,email}=req.body;
    try{
        const user=await db.User.create({firstName:req.body.firstName,lastName:req.body.lastName,email:req.body.email});
        res.json(user)
    }
    catch(error){
        res.status(500).json({message:"SERVER ERROR"})
  }
}))
app.delete('/users/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(parseInt(req.params.id))
        if(!user)
            return res.status(404).json({"Message":"User Not found"})
        await user.destroy()
        res.status(201).json({"Message":"User deleted"})
    }
    catch(error){
        res.status(500).json({message:"SERVER ERROR"})
    }


}))

app.put('/users/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(parseInt(req.params.id))
        if(!user)
            return res.status(404).json({Message:"User not found!"})
        user.firstName=req.body.firstName;
        user.lastName=req.body.lastName;
        user.email=req.body.email;
        await user.save();
        res.status(201).json({message:"User updated"})
  }
  catch(error){
    res.status(500).json({message:"SERVER ERROR"})
  }
}))


*/ 






/*

app.get('/posts',(async(req,res)=>{
    try{
        const post=await db.Post.findAll();
        res.json(post)
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))


app.post('/users/:id/posts',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.id)
        if(!user)
            return res.status(404).json({messaage:"User isn't available"})

        const post=await db.Post.create({"content":req.body.content,"userId":parseInt(req.params.id)})
        if(post.length>0)
            res.json(post)
        else
            res.json({message:"There is no posts to show"})
    }
    catch{
        res.status(500).json({messaage:"SERVER ERROR"})
    }

}))

app.get('/users/:id/posts', async (req, res) => {
    try {
        const user = await db.User.findByPk(req.params.id, {
            include: [db.Post]  
        });

        if (!user)
            return res.status(404).json({ message: "User isn't available" });

        res.status(200).json(user.Posts);
    } catch (error) {
        res.status(500).json({ message: "SERVER ERROR" });
    }
});


app.get('/posts',(async(req,res)=>{
    try{
        const user=await db.Post.findAll()
        res.json(user)
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))

app.delete('/posts/:id',(async(req,res)=>{
    try{
        const post =await db.Post.findByPk(req.params.id)
        if(!post){
            return res.status(404).json({message:"Post not found"})
        }
        post.destroy();

        res.status(500).json({message:"Post deleted"})
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))

app.delete('/users/:userId/posts/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.userId)
        if(!user)
           return res.status(404).json({message:"User not found"})

        const post =await db.Post.findByPk(req.params.id)
        if(!post){
            return res.status(404).json({message:"Post not found"})
        }
        post.destroy();

        res.status(500).json({message:"Post deleted"})
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))

app.put('/users/:userId/posts/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.userId)
        if(!user)
            res.status(404).json({message:"User not found"})

        const post =await db.Post.findByPk(req.params.id)
        if(!post){
            return res.status(404).json({message:"Post not found"})
        }
        post.content=req.body.content;
        await post.save()

        
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))



*/



/*

app.get('/users/:userId/posts/:postId/comments',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.userId)
        if(!user)
            return res.status(404).json({message:"user isn't define"})
        const comment=await db.Post.findByPk(req.params.postId);
        if(!comment){
            return res.status(404).json({message:"Post not found"})
        }
        res.json(comment)
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))

app.post('/users/:userId/posts/:postId/comments',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.userId)
        if(!user)
            return res.status(404).json({message:"user isn't define"})


        const post=await db.Post.findByPk(req.params.postId);
        if(!post){
            return res.status(404).json({message:"Post not found"})
        }
        const coMMent=await db.Comments.create({"content":req.body.content,"userId":req.params.userId,"postId":req.params.postId})
        
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }
}))


app.delete('/users/:userId/posts/:postId/comments/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.userId)
        if(!user)
            return res.status(404).json({message:"user isn't define"})


        const post=await db.Post.findByPk(req.params.postId);
        if(!post){
            return res.status(404).json({message:"Post not found"})
        }

        const coMMent=await db.Comments.findByPk(req.params.id)
        if(!coMMent)
            return res.status(404).json({message:"Comment not found"})

        await coMMent.destroy()
        await coMMent.save()
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }

}))

app.put('/users/:userId/posts/:postId/comments/:id',(async(req,res)=>{
    try{
        const user=await db.User.findByPk(req.params.userId)
        if(!user)
            return res.status(404).json({message:"user isn't define"})


        const post=await db.Post.findByPk(req.params.postId);
        if(!post){
            return res.status(404).json({message:"Post not found"})
        }

        const coMMent=await db.Comments.findByPk(req.params.id)
        if(!coMMent)
            return res.status(404).json({message:"Comment not found"})

       coMMent.userId=req.params.userId;
       coMMent.postId=req.params.postId;
       coMMent.content=req.body.content;
       await coMMent.save()
       res.status(201).json({message:"Comment edited"})
    }
    catch{
        res.status(500).json({message:"SERVER ERROR"})
    }


   

}))



*/ 


/* 
app.get('/users/:userId/posts/:postId/likes', async (req, res) => {
    try {
        const user = await db.User.findByPk(req.params.userId);
        if (!user)
            return res.status(404).json({ message: "User not found" });

        const post = await db.Post.findByPk(req.params.postId);
        if (!post)
            return res.status(404).json({ message: "Post not found" });

        const likes = await db.Like.findAll({
            where: { postId: req.params.postId }
        });

        res.status(200).json(likes);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


app.post('/users/:userId/posts/:postId/likes', async (req, res) => {
    try {
        const user = await db.User.findByPk(req.params.userId);
        if (!user)
            return res.status(404).json({ message: "User not found" });

        const post = await db.Post.findByPk(req.params.postId);
        if (!post)
            return res.status(404).json({ message: "Post not found" });

        

        const like = await db.Like.create({
            userId: req.params.userId,
            postId: req.params.postId,
            Liked:true
        });

        res.status(201).json({ message: "Post liked" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.delete('/users/:userId/posts/:postId/likes/:id', async (req, res) => {
    try {
        const user = await db.User.findByPk(req.params.userId);
        if (!user)
            return res.status(404).json({ message: "User not found" });

        const post = await db.Post.findByPk(req.params.postId);
        if (!post)
            return res.status(404).json({ message: "Post not found" });

        const like = await db.Like.findByPk(req,params.id)
        if (!like)
            return res.status(404).json({ message: "Like not found" });

        await like.destroy();
        res.status(200).json({ message: "Post unliked" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


*/
