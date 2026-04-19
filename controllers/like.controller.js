const likeService = require('../services/like.service');

exports.getLikes = async (req, res) => {
    try {
        const result = await likeService.getLikes(req.params.id, req.params.postId);
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        res.status(200).json(result);
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.likePost = async (req, res) => {
    try {
        const result = await likeService.likePost(req.params.id, req.params.postId);
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        if (result?.error === 'Already liked')
            return res.status(400).json({ message: "Already liked" });
        res.status(201).json({ message: "Post liked", result });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.unlikePost = async (req, res) => {
    try {
        const result = await likeService.unlikePost(
            req.params.id,
            req.params.postId,
            req.params.likeId
        );
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        if (result?.error === 'Like not found')
            return res.status(404).json({ message: "Like not found" });
        res.status(200).json({ message: "Post unliked" });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};