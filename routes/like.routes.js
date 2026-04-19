const express = require('express');
const router = express.Router({ mergeParams: true });
const likeController = require('../controllers/like.controller');

router.get('/', likeController.getLikes);
router.post('/', likeController.likePost);
router.delete('/:likeId', likeController.unlikePost);

module.exports = router;