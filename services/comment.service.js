const db = require('../models');

exports.getComments = async (userId, postId) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    return await db.Comment.findAll({ where: { postId } });
};

exports.createComment = async (userId, postId, data) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    return await db.Comment.create({
        content: data.content,
        userId,
        postId
    });
};

exports.updateComment = async (userId, postId, commentId, data) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    const comment = await db.Comment.findByPk(commentId);
    if (!comment) return { error: 'Comment not found' };
    comment.content = data.content;
    await comment.save();
    return comment;
};

exports.deleteComment = async (userId, postId, commentId) => {
    const user = await db.User.findByPk(userId);
    if (!user) return { error: 'User not found' };
    const post = await db.Post.findByPk(postId);
    if (!post) return { error: 'Post not found' };
    const comment = await db.Comment.findByPk(commentId);
    if (!comment) return { error: 'Comment not found' };
    await comment.destroy();
    return true;
};