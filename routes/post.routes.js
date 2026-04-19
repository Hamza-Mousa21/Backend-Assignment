const express = require('express');
const router = express.Router({ mergeParams: true });
const postController = require('../controllers/post.controller');

router.get('/', postController.getPostsByUser);
router.post('/', postController.createPost);
router.put('/:postId', postController.updatePost);
router.delete('/:postId', postController.deletePost);

module.exports = router;