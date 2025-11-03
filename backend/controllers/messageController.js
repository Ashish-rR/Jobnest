// const Message = require('../models/Message');
// const JobSeeker = require('../models/JobSeeker');
// const Employer = require('../models/Employer');

// // Send message
// exports.sendMessage = async (req, res) => {
//   try {
//     const { receiverId, receiverType, messageContent } = req.body;
//     const senderId = req.user.userId;
//     const senderType = req.user.userType;

//     const newMessage = new Message({
//       senderId,
//       senderType,
//       receiverId,
//       receiverType,
//       messageContent
//     });

//     await newMessage.save();

//     res.status(201).json({ 
//       message: 'Message sent successfully',
//       data: newMessage
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Error sending message' });
//   }
// };

// // Get messages between two users
// exports.getMessages = async (req, res) => {
//   try {
//     const userId = req.user.userId;
//     const { otherUserId } = req.params;

//     const messages = await Message.find({
//       $or: [
//         { senderId: userId, receiverId: otherUserId },
//         { senderId: otherUserId, receiverId: userId }
//       ]
//     }).sort({ sentAt: 1 });

//     res.json(messages);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Error fetching messages' });
//   }
// };

// // Get all conversations
// exports.getConversations = async (req, res) => {
//   try {
//     const userId = req.user.userId;

//     const messages = await Message.find({
//       $or: [
//         { senderId: userId },
//         { receiverId: userId }
//       ]
//     }).sort({ sentAt: -1 });

//     // Extract unique user IDs
//     const userIds = new Set();
//     messages.forEach(msg => {
//       if (msg.senderId.toString() !== userId.toString()) {
//         userIds.add({ id: msg.senderId, type: msg.senderType });
//       }
//       if (msg.receiverId.toString() !== userId.toString()) {
//         userIds.add({ id: msg.receiverId, type: msg.receiverType });
//       }
//     });

//     res.json({ messages, conversations: Array.from(userIds) });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Error fetching conversations' });
//   }
// };

// // Search users by email
// exports.searchUserByEmail = async (req, res) => {
//   try {
//     const { email } = req.query;

//     if (!email) {
//       return res.status(400).json({ message: 'Email is required' });
//     }

//     // Search in both JobSeeker and Employer
//     const jobSeeker = await JobSeeker.findOne({ email }).select('-password');
//     const employer = await Employer.findOne({ email }).select('-password');

//     if (jobSeeker) {
//       return res.json({ user: jobSeeker, userType: 'jobseeker' });
//     }

//     if (employer) {
//       return res.json({ user: employer, userType: 'employer' });
//     }

//     res.status(404).json({ message: 'User not found' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Error searching user' });
//   }
// };




const Message = require('../models/Message');
const JobSeeker = require('../models/JobSeeker');
const Employer = require('../models/Employer');

// Send message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, receiverType, messageContent } = req.body;
    const senderId = req.user.userId;
    const senderType = req.user.userType;

    const newMessage = new Message({
      senderId,
      senderType,
      receiverId,
      receiverType,
      messageContent
    });

    await newMessage.save();

    res.status(201).json({ 
      message: 'Message sent successfully',
      data: newMessage
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error sending message' });
  }
};

// Get messages between two users
exports.getMessages = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { otherUserId } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: userId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: userId }
      ]
    }).sort({ sentAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching messages' });
  }
};

// Get all conversations with message data
exports.getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;

    const messages = await Message.find({
      $or: [
        { senderId: userId },
        { receiverId: userId }
      ]
    }).sort({ sentAt: -1 });

    // Populate sender and receiver names
    const populatedMessages = [];
    
    for (let msg of messages) {
      let senderName = 'Unknown';
      let receiverName = 'Unknown';

      // Get sender name
      if (msg.senderType === 'jobseeker') {
        const sender = await JobSeeker.findById(msg.senderId).select('firstName lastName');
        if (sender) senderName = `${sender.firstName} ${sender.lastName}`;
      } else {
        const sender = await Employer.findById(msg.senderId).select('firstName lastName');
        if (sender) senderName = `${sender.firstName} ${sender.lastName}`;
      }

      // Get receiver name
      if (msg.receiverType === 'jobseeker') {
        const receiver = await JobSeeker.findById(msg.receiverId).select('firstName lastName');
        if (receiver) receiverName = `${receiver.firstName} ${receiver.lastName}`;
      } else {
        const receiver = await Employer.findById(msg.receiverId).select('firstName lastName');
        if (receiver) receiverName = `${receiver.firstName} ${receiver.lastName}`;
      }

      populatedMessages.push({
        ...msg.toObject(),
        senderName,
        receiverName
      });
    }

    res.json({ messages: populatedMessages });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching conversations' });
  }
};

// Search user by email
exports.searchUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Search in both JobSeeker and Employer
    const jobSeeker = await JobSeeker.findOne({ email }).select('-password');
    const employer = await Employer.findOne({ email }).select('-password');

    if (jobSeeker) {
      return res.json({ user: jobSeeker, userType: 'jobseeker' });
    }

    if (employer) {
      return res.json({ user: employer, userType: 'employer' });
    }

    res.status(404).json({ message: 'User not found' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error searching user' });
  }
};