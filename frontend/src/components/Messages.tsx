// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Navbar from './Navbar';
// import api from '../utils/api';
// import io from 'socket.io-client';

// const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

// const Messages: React.FC = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState<any>(null);
//   const [searchEmail, setSearchEmail] = useState('');
//   const [selectedUser, setSelectedUser] = useState<any>(null);
//   const [messages, setMessages] = useState<any[]>([]);
//   const [newMessage, setNewMessage] = useState('');
//   const [socket, setSocket] = useState<any>(null);
//   const messagesEndRef = useRef<null | HTMLDivElement>(null);

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//     if (!storedUser.id) {
//       navigate('/login');
//       return;
//     }
//     setUser(storedUser);

//     // Initialize socket connection
//     const newSocket = io(SOCKET_URL);
//     setSocket(newSocket);

//     newSocket.on('receiveMessage', (messageData: any) => {
//       setMessages(prev => [...prev, messageData]);
//     });

//     return () => {
//       newSocket.close();
//     };
//   }, [navigate]);

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   const handleSearchUser = async () => {
//     if (!searchEmail.trim()) {
//       alert('Please enter an email');
//       return;
//     }

//     try {
//       const response = await api.get(`/messages/search/user?email=${searchEmail}`);
//       setSelectedUser(response.data.user);
      
//       // Fetch messages with this user
//       fetchMessages(response.data.user._id);
//     } catch (err: any) {
//       console.error('Error searching user:', err);
//       alert(err.response?.data?.message || 'User not found');
//     }
//   };

//   const fetchMessages = async (otherUserId: string) => {
//     try {
//       const response = await api.get(`/messages/${otherUserId}`);
//       setMessages(response.data);
//     } catch (err) {
//       console.error('Error fetching messages:', err);
//     }
//   };

//   const handleSendMessage = async () => {
//     if (!newMessage.trim() || !selectedUser) {
//       return;
//     }

//     const messageData = {
//       senderId: user.id,
//       senderType: user.userType,
//       receiverId: selectedUser._id,
//       receiverType: selectedUser.userType,
//       messageContent: newMessage,
//       sentAt: new Date()
//     };

//     try {
//       await api.post('/messages', messageData);
      
//       // Emit via socket
//       if (socket) {
//         socket.emit('sendMessage', messageData);
//       }

//       setMessages(prev => [...prev, messageData]);
//       setNewMessage('');
//     } catch (err) {
//       console.error('Error sending message:', err);
//       alert('Error sending message');
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   return (
//     <>
//       <Navbar userType={user?.userType} />
//       <div className="container mt-4">
//         <h2 className="mb-4">Messages</h2>

//         <div className="row">
//           <div className="col-md-4">
//             <div className="card card-custom">
//               <div className="card-body">
//                 <h5>Find User</h5>
//                 <div className="input-group mb-3">
//                   <input
//                     type="email"
//                     className="form-control"
//                     placeholder="Enter email address"
//                     value={searchEmail}
//                     onChange={(e) => setSearchEmail(e.target.value)}
//                     aria-label="Search user by email"
//                   />
//                   <button
//                     className="btn btn-primary"
//                     onClick={handleSearchUser}
//                   >
//                     Search
//                   </button>
//                 </div>

//                 {selectedUser && (
//                   <div className="mt-3 p-3" style={{ background: '#f8f9fa', borderRadius: '5px' }}>
//                     <h6>
//                       {selectedUser.firstName} {selectedUser.lastName}
//                     </h6>
//                     <p className="mb-0 text-muted">{selectedUser.email}</p>
//                     {selectedUser.companyName && (
//                       <p className="mb-0 text-muted">
//                         <small>{selectedUser.companyName}</small>
//                       </p>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="col-md-8">
//             {selectedUser ? (
//               <div className="message-container">
//                 <h5 className="mb-3">
//                   Chat with {selectedUser.firstName} {selectedUser.lastName}
//                 </h5>

//                 <div className="message-list">
//                   {messages.length === 0 ? (
//                     <p className="text-muted text-center">No messages yet. Start the conversation!</p>
//                   ) : (
//                     messages.map((msg, index) => (
//                       <div
//                         key={index}
//                         className={`message-item ${
//                           msg.senderId === user.id || msg.senderId._id === user.id
//                             ? 'message-sent'
//                             : 'message-received'
//                         }`}
//                       >
//                         <div>{msg.messageContent}</div>
//                         <div className="message-time">
//                           {new Date(msg.sentAt).toLocaleTimeString()}
//                         </div>
//                       </div>
//                     ))
//                   )}
//                   <div ref={messagesEndRef} />
//                 </div>

//                 <div className="input-group">
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Type your message..."
//                     value={newMessage}
//                     onChange={(e) => setNewMessage(e.target.value)}
//                     onKeyPress={handleKeyPress}
//                     aria-label="Message input"
//                   />
//                   <button
//                     className="btn btn-primary"
//                     onClick={handleSendMessage}
//                   >
//                     Send
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="alert alert-info">
//                 Search for a user by email to start messaging
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Messages;



// // import React, { useState, useEffect, useRef } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import Navbar from './Navbar';
// // import api from '../utils/api';
// // import io from 'socket.io-client';

// // const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

// // const Messages: React.FC = () => {
// //   const navigate = useNavigate();
// //   const [user, setUser] = useState<any>(null);
// //   const [searchEmail, setSearchEmail] = useState('');
// //   const [selectedUser, setSelectedUser] = useState<any>(null);
// //   const [messages, setMessages] = useState<any[]>([]);
// //   const [newMessage, setNewMessage] = useState('');
// //   const [socket, setSocket] = useState<any>(null);
// //   const [loading, setLoading] = useState(false);
// //   const messagesEndRef = useRef<null | HTMLDivElement>(null);

// //   useEffect(() => {
// //     const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
// //     if (!storedUser.id) {
// //       navigate('/login');
// //       return;
// //     }
// //     setUser(storedUser);

// //     // Initialize socket connection
// //     const newSocket = io(SOCKET_URL);
// //     setSocket(newSocket);

// //     // Listen for incoming messages
// //     newSocket.on('receiveMessage', (messageData: any) => {
// //       console.log('Received message via socket:', messageData);
// //       setMessages(prev => [...prev, messageData]);
// //     });

// //     return () => {
// //       newSocket.close();
// //     };
// //   }, [navigate]);

// //   useEffect(() => {
// //     scrollToBottom();
// //   }, [messages]);

// //   const scrollToBottom = () => {
// //     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
// //   };

// //   const handleSearchUser = async () => {
// //     if (!searchEmail.trim()) {
// //       alert('Please enter an email');
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const response = await api.get(`/messages/search/user?email=${searchEmail}`);
// //       setSelectedUser(response.data.user);
      
// //       // Fetch messages with this user
// //       await fetchMessages(response.data.user._id);
// //     } catch (err: any) {
// //       console.error('Error searching user:', err);
// //       alert(err.response?.data?.message || 'User not found');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchMessages = async (otherUserId: string) => {
// //     try {
// //       const response = await api.get(`/messages/${otherUserId}`);
// //       setMessages(response.data);
// //       console.log('Fetched messages:', response.data);
// //     } catch (err) {
// //       console.error('Error fetching messages:', err);
// //     }
// //   };

// //   const handleSendMessage = async () => {
// //     if (!newMessage.trim() || !selectedUser) {
// //       return;
// //     }

// //     const messageData = {
// //       senderId: user.id,
// //       senderType: user.userType,
// //       receiverId: selectedUser._id,
// //       receiverType: selectedUser.userType,
// //       messageContent: newMessage,
// //       sentAt: new Date()
// //     };

// //     try {
// //       // Save to database
// //       const response = await api.post('/messages', messageData);
      
// //       // Emit via socket for real-time
// //       if (socket) {
// //         socket.emit('sendMessage', response.data.data);
// //       }

// //       // Add to local messages
// //       setMessages(prev => [...prev, response.data.data]);
// //       setNewMessage('');
      
// //       console.log('Message sent:', response.data);
// //     } catch (err) {
// //       console.error('Error sending message:', err);
// //       alert('Error sending message');
// //     }
// //   };

// //   const handleKeyPress = (e: React.KeyboardEvent) => {
// //     if (e.key === 'Enter' && !e.shiftKey) {
// //       e.preventDefault();
// //       handleSendMessage();
// //     }
// //   };

// //   const handleRefresh = () => {
// //     if (selectedUser) {
// //       fetchMessages(selectedUser._id);
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar userType={user?.userType} />
// //       <div className="container mt-4">
// //         <h2 className="mb-4">Messages</h2>

// //         <div className="row">
// //           <div className="col-md-4">
// //             <div className="card card-custom">
// //               <div className="card-body">
// //                 <h5>Find User</h5>
// //                 <div className="input-group mb-3">
// //                   <input
// //                     type="email"
// //                     className="form-control"
// //                     placeholder="Enter email address"
// //                     value={searchEmail}
// //                     onChange={(e) => setSearchEmail(e.target.value)}
// //                     onKeyPress={(e) => e.key === 'Enter' && handleSearchUser()}
// //                     aria-label="Search user by email"
// //                   />
// //                   <button
// //                     className="btn btn-primary"
// //                     onClick={handleSearchUser}
// //                     disabled={loading}
// //                   >
// //                     {loading ? 'Searching...' : 'Search'}
// //                   </button>
// //                 </div>

// //                 {selectedUser && (
// //                   <div className="mt-3 p-3" style={{ background: '#f8f9fa', borderRadius: '5px' }}>
// //                     <h6>
// //                       {selectedUser.firstName} {selectedUser.lastName}
// //                     </h6>
// //                     <p className="mb-0 text-muted">{selectedUser.email}</p>
// //                     {selectedUser.companyName && (
// //                       <p className="mb-0 text-muted">
// //                         <small>{selectedUser.companyName}</small>
// //                       </p>
// //                     )}
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>

// //           <div className="col-md-8">
// //             {selectedUser ? (
// //               <div className="message-container">
// //                 <div className="d-flex justify-content-between align-items-center mb-3">
// //                   <h5 className="mb-0">
// //                     Chat with {selectedUser.firstName} {selectedUser.lastName}
// //                   </h5>
// //                   <button 
// //                     className="btn btn-sm btn-outline-primary"
// //                     onClick={handleRefresh}
// //                   >
// //                     🔄 Refresh
// //                   </button>
// //                 </div>

// //                 <div className="message-list">
// //                   {messages.length === 0 ? (
// //                     <p className="text-muted text-center">No messages yet. Start the conversation!</p>
// //                   ) : (
// //                     messages.map((msg, index) => {
// //                       const isSent = msg.senderId === user.id || msg.senderId._id === user.id || msg.senderId.toString() === user.id;
                      
// //                       return (
// //                         <div
// //                           key={index}
// //                           className={`message-item ${
// //                             isSent ? 'message-sent' : 'message-received'
// //                           }`}
// //                         >
// //                           <div>{msg.messageContent}</div>
// //                           <div className="message-time">
// //                             {new Date(msg.sentAt).toLocaleTimeString()}
// //                           </div>
// //                         </div>
// //                       );
// //                     })
// //                   )}
// //                   <div ref={messagesEndRef} />
// //                 </div>

// //                 <div className="input-group">
// //                   <input
// //                     type="text"
// //                     className="form-control"
// //                     placeholder="Type your message..."
// //                     value={newMessage}
// //                     onChange={(e) => setNewMessage(e.target.value)}
// //                     onKeyPress={handleKeyPress}
// //                     aria-label="Message input"
// //                   />
// //                   <button
// //                     className="btn btn-primary"
// //                     onClick={handleSendMessage}
// //                   >
// //                     Send
// //                   </button>
// //                 </div>
// //               </div>
// //             ) : (
// //               <div className="alert alert-info">
// //                 Search for a user by email to start messaging
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default Messages;



import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';
import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

interface Conversation {
  userId: string;
  userName: string;
  userEmail: string;
  userType: string;
  lastMessage: string;
  lastMessageTime: Date;
}

const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState<any>(null);
  const [searchEmail, setSearchEmail] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!storedUser.id) {
      navigate('/login');
      return;
    }
    setUser(storedUser);

    // Initialize socket connection
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    // Register user with socket
    newSocket.emit('registerUser', storedUser.id);

    // Listen for incoming messages
    newSocket.on('receiveMessage', (messageData: any) => {
      console.log('Received message via socket:', messageData);
      
      // If message is for current chat, add it to messages
      if (selectedUser && 
          (messageData.senderId === selectedUser._id || messageData.receiverId === selectedUser._id)) {
        setMessages(prev => [...prev, messageData]);
      }
      
      // Update conversation list
      loadConversations();
    });

    // Load initial conversations
    loadConversations();

    return () => {
      newSocket.close();
    };
  }, [navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-refresh messages every 3 seconds when chat is open
  useEffect(() => {
    let interval: any;
    
    if (selectedUser) {
      interval = setInterval(() => {
        fetchMessages(selectedUser._id);
      }, 3000); // Refresh every 3 seconds
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [selectedUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    try {
      const response = await api.get('/messages');
      const allMessages = response.data.messages;

      // Group messages by user
      const conversationsMap = new Map<string, Conversation>();

      allMessages.forEach((msg: any) => {
        const otherUserId = msg.senderId.toString() === user?.id 
          ? msg.receiverId.toString() 
          : msg.senderId.toString();

        if (!conversationsMap.has(otherUserId)) {
          conversationsMap.set(otherUserId, {
            userId: otherUserId,
            userName: msg.senderId.toString() === user?.id 
              ? (msg.receiverName || 'Unknown User')
              : (msg.senderName || 'Unknown User'),
            userEmail: '',
            userType: msg.senderId.toString() === user?.id ? msg.receiverType : msg.senderType,
            lastMessage: msg.messageContent,
            lastMessageTime: new Date(msg.sentAt)
          });
        } else {
          const existing = conversationsMap.get(otherUserId)!;
          if (new Date(msg.sentAt) > existing.lastMessageTime) {
            existing.lastMessage = msg.messageContent;
            existing.lastMessageTime = new Date(msg.sentAt);
          }
        }
      });

      const convArray = Array.from(conversationsMap.values());
      convArray.sort((a, b) => b.lastMessageTime.getTime() - a.lastMessageTime.getTime());
      
      setConversations(convArray);
    } catch (err) {
      console.error('Error loading conversations:', err);
    }
  };

  const handleSearchUser = async () => {
    if (!searchEmail.trim()) {
      alert('Please enter an email');
      return;
    }

    setSearchLoading(true);
    try {
      const response = await api.get(`/messages/search/user?email=${searchEmail}`);
      const foundUser = response.data.user;
      
      setSelectedUser(foundUser);
      await fetchMessages(foundUser._id);
      setShowSearchModal(false);
      setSearchEmail('');
      
      // Add to conversations if not exists
      const existsInConv = conversations.find(c => c.userId === foundUser._id);
      if (!existsInConv) {
        const newConv: Conversation = {
          userId: foundUser._id,
          userName: `${foundUser.firstName} ${foundUser.lastName}`,
          userEmail: foundUser.email,
          userType: response.data.userType,
          lastMessage: 'No messages yet',
          lastMessageTime: new Date()
        };
        setConversations(prev => [newConv, ...prev]);
      }
    } catch (err: any) {
      console.error('Error searching user:', err);
      alert(err.response?.data?.message || 'User not found');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleConversationClick = async (conv: Conversation) => {
    // Fetch full user details
    try {
      const response = await api.get(`/messages/search/user?email=${conv.userEmail || 'unknown'}`);
      const userData = response.data.user;
      setSelectedUser(userData);
      await fetchMessages(conv.userId);
    } catch (err) {
      // If can't fetch user details, create basic user object
      const basicUser = {
        _id: conv.userId,
        firstName: conv.userName.split(' ')[0],
        lastName: conv.userName.split(' ')[1] || '',
        email: conv.userEmail,
        userType: conv.userType
      };
      setSelectedUser(basicUser);
      await fetchMessages(conv.userId);
    }
  };

  const fetchMessages = async (otherUserId: string) => {
    try {
      const response = await api.get(`/messages/${otherUserId}`);
      setMessages(response.data);
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) {
      return;
    }

    const messageData = {
      senderId: user.id,
      senderType: user.userType,
      receiverId: selectedUser._id,
      receiverType: selectedUser.userType,
      messageContent: newMessage,
      sentAt: new Date()
    };

    try {
      const response = await api.post('/messages', messageData);
      
      // Emit via socket for real-time
      if (socket) {
        socket.emit('sendMessage', response.data.data);
      }

      // Add to local messages
      setMessages(prev => [...prev, response.data.data]);
      setNewMessage('');
      
      // Update conversations list
      loadConversations();
    } catch (err) {
      console.error('Error sending message:', err);
      alert('Error sending message');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    const d = new Date(date);
    const now = new Date();
    const diffInHours = (now.getTime() - d.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else {
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <>
      <Navbar userType={user?.userType} />
      <div className="messages-container-main">
        {/* Left Sidebar - Conversations List */}
        <div className="conversations-sidebar">
          <div className="sidebar-header">
            <h5>Messages</h5>
            <button 
              className="btn btn-primary btn-sm"
              onClick={() => setShowSearchModal(true)}
            >
              + New Chat
            </button>
          </div>

          <div className="conversations-list">
            {conversations.length === 0 ? (
              <div className="no-conversations">
                <p>No conversations yet</p>
                <button 
                  className="btn btn-outline-primary btn-sm mt-2"
                  onClick={() => setShowSearchModal(true)}
                >
                  Start a conversation
                </button>
              </div>
            ) : (
              conversations.map((conv, index) => (
                <div 
                  key={index}
                  className={`conversation-item ${selectedUser?._id === conv.userId ? 'active' : ''}`}
                  onClick={() => handleConversationClick(conv)}
                >
                  <div className="conversation-avatar">
                    {conv.userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="conversation-details">
                    <div className="conversation-name">{conv.userName}</div>
                    <div className="conversation-last-message">
                      {conv.lastMessage.length > 30 
                        ? conv.lastMessage.substring(0, 30) + '...' 
                        : conv.lastMessage}
                    </div>
                  </div>
                  <div className="conversation-time">
                    {formatTime(conv.lastMessageTime)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Chat Area */}
        <div className="chat-area">
          {selectedUser ? (
            <>
              <div className="chat-header">
                <div className="chat-user-info">
                  <div className="chat-avatar">
                    {selectedUser.firstName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="chat-user-name">
                      {selectedUser.firstName} {selectedUser.lastName}
                    </div>
                    <div className="chat-user-email">{selectedUser.email}</div>
                  </div>
                </div>
              </div>

              <div className="chat-messages">
                {messages.length === 0 ? (
                  <div className="no-messages">
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  messages.map((msg, index) => {
                    const isSent = msg.senderId === user.id || 
                                   msg.senderId._id === user.id || 
                                   msg.senderId.toString() === user.id;
                    
                    return (
                      <div
                        key={index}
                        className={`message-bubble ${isSent ? 'sent' : 'received'}`}
                      >
                        <div className="message-content">{msg.messageContent}</div>
                        <div className="message-timestamp">
                          {new Date(msg.sentAt).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input-area">
                <input
                  type="text"
                  className="form-control chat-input"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  aria-label="Message input"
                />
                <button
                  className="btn btn-primary send-button"
                  onClick={handleSendMessage}
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              <div className="no-chat-icon">💬</div>
              <h4>Select a conversation</h4>
              <p>Choose a conversation from the left or start a new chat</p>
              <button 
                className="btn btn-primary"
                onClick={() => setShowSearchModal(true)}
              >
                Start New Chat
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Search User Modal */}
      {showSearchModal && (
        <div className="modal-overlay-custom" onClick={() => setShowSearchModal(false)}>
          <div className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-custom">
              <h5>Start New Chat</h5>
              <button 
                className="close-btn-custom"
                onClick={() => setShowSearchModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body-custom">
              <p className="text-muted mb-3">Enter email address to find user</p>
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="user@example.com"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearchUser()}
                  aria-label="Search user by email"
                />
                <button
                  className="btn btn-primary"
                  onClick={handleSearchUser}
                  disabled={searchLoading}
                >
                  {searchLoading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Messages;