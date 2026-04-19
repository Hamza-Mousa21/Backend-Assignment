const db = require('../models');

exports.getLikes = async (userId, postId) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    return await db.Like.findAll({ where: { postId } });
};

exports.likePost = async (userId, postId) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    const existingLike = await db.Like.findOne({
        where: { userId, postId }
    });
    if (existingLike) return { error: 'Already liked' };
    return await db.Like.create({ userId, postId });
};

exports.unlikePost = async (userId, postId, likeId) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    const like = await db.Like.findByPk(likeId);
    if (!like) return { error: 'Like not found' };
    await like.destroy();
    return true;
};