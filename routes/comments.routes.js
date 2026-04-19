const express = require('express');
const router = express.Router({ mergeParams: true }); 
const commentController = require('../controllers/comment.controller');

router.get('/', commentController.getComments);
router.post('/', commentController.createComment);
router.put('/:commentId', commentController.updateComment);
router.delete('/:commentId', commentController.deleteComment);

module.exports = router;