const db = require('../models');

exports.getPostsByUser = async (userId) => {
    const user = await db.User.findByPk(userId, {
        include: [db.Post]
    });
    if (!user) return null;
    return user.Posts;
};

exports.createPost = async (userId, data) => {
    const user = await db.User.findByPk(userId);
    if (!user) return null;
    return await db.Post.create({
        content: data.content,
        userId: userId
    });
};

exports.updatePost = async (userId, postId, data) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    post.content = data.content;
    await post.save();
    return post;
};

exports.deletePost = async (userId, postId) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    await post.destroy();
    return true;
};