const postService = require('../services/post.service');

exports.getPostsByUser = async (req, res) => {
    try {
        const posts = await postService.getPostsByUser(req.params.id);
        if (posts === null)
            return res.status(404).json({ message: "User not found" });
        res.status(200).json(posts);
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.createPost = async (req, res) => {
    try {
        const post = await postService.createPost(req.params.id, req.body);
        if (post === null)
            return res.status(404).json({ message: "User not found" });
        res.status(201).json(post);
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.updatePost = async (req, res) => {
    try {
        const result = await postService.updatePost(req.params.id, req.params.postId, req.body);
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        res.status(200).json({ message: "Post updated" });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};

exports.deletePost = async (req, res) => {
    try {
        const result = await postService.deletePost(req.params.id, req.params.postId);
        if (result?.error === 'User not found')
            return res.status(404).json({ message: "User not found" });
        if (result?.error === 'Post not found')
            return res.status(404).json({ message: "Post not found" });
        res.status(200).json({ message: "Post deleted" });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};