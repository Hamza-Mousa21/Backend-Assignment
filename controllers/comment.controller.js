const commentService = require('../services/comment.service');

exports.getComments = async (req, res) => {
    try {
        const result = await commentService.getComments(req.params.id, req.params.postId);
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        res.status(200).json(result);
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.createComment = async (req, res) => {
    try {
        const result = await commentService.createComment(req.params.id, req.params.postId, req.body);
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        res.status(201).json(result);
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.updateComment = async (req, res) => {
    try {
        const result = await commentService.updateComment(
            req.params.id,
            req.params.postId,
            req.params.commentId,
            req.body
        );
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        if (result?.error === 'Comment not found')
            return res.status(404).json({ message: "Comment not found" });
        res.status(200).json({ message: "Comment updated" });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.deleteComment = async (req, res) => {
    try {
        const result = await commentService.deleteComment(
            req.params.id,
            req.params.postId,
            req.params.commentId
        );
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        if (result?.error === 'Comment not found')
            return res.status(404).json({ message: "Comment not found" });
        res.status(200).json({ message: "Comment deleted" });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};