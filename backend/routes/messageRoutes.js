const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middleware/auth');

// Send message
router.post('/', authMiddleware, messageController.sendMessage);

// Get messages with specific user
router.get('/:otherUserId', authMiddleware, messageController.getMessages);

// Get all conversations
router.get('/', authMiddleware, messageController.getConversations);

// Search user by email
router.get('/search/user', authMiddleware, messageController.searchUserByEmail);

module.exports = router;