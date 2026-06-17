// const ChatInterface = () => {


//   return(
//     <div className="other-interface">
//       <textarea placeholder="Enter text here..." style={{ width: '100%', height: '100px' }} />
//     </div>
//   )
// }

// export default ChatInterface


// // working perfectly for convo with chatgpt
// import React, { useState } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [errorMessage, setErrorMessage] = useState(null);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%' }}>
//         Send
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;




// // working well parses content from chatgpt and triggers function
// import React, { useState } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed


// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [errorMessage, setErrorMessage] = useState(null);



  

  
  
//   function createPlanet() {
//     console.log('Creating a new planet...');
//     // Logic to create a new planet
//   }
  
//   function deleteAllShapes() {
//     console.log('Deleting all shapes...');
//     // Logic to delete all shapes
//   }
  
//   function updateModel() {
//     console.log('Updating model...');
//     // Logic to update model
//   }
  



//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       checkForKeywords(apiMessage.content); // Check for keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const checkForKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         action();
//       }
//     }
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%' }}>
//         Send
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;


// // adds a hard coded shape when keyword is said
// import React, { useState } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed
// import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [errorMessage, setErrorMessage] = useState(null);

//   const addShape = useShapeStorage((state) => state.addShape);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       checkForKeywords(apiMessage.content); // Check for keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const checkForKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         action();
//       }
//     }
//   };

//   const createPlanet = () => {
//     console.log('Creating a new planet...');
//     addShape(0, 10, 0, [1, 32, 32], 'dynamic'); // Adjust parameters as needed
//   };

//   const deleteAllShapes = () => {
//     console.log('Deleting all shapes...');
//     clearShapes();
//   };

//   const updateModel = () => {
//     console.log('Updating model...');
//     // Logic to update model
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%' }}>
//         Send
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;



// // added custom id 
// import React, { useState } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed
// import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [errorMessage, setErrorMessage] = useState(null);

//   const addShapeWithId = useShapeStorage((state) => state.addShapeWithId);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       checkForKeywords(apiMessage.content); // Check for keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const checkForKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         action();
//       }
//     }
//   };

//   const createPlanet = () => {
//     console.log('Creating a new planet...');
//     // Example: Using predefined values for demonstration purposes
//     addShapeWithId('custom-id-planet', 0, 0, 0, [1, 32, 32], 'dynamic');
//   };

//   const deleteAllShapes = () => {
//     console.log('Deleting all shapes...');
//     clearShapes();
//   };

//   const updateModel = () => {
//     console.log('Updating model...');
//     // Logic to update model
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%' }}>
//         Send
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;












// this works the absloute best

// import React, { useState, useEffect } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed
// import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState(() => {
//     const savedMessages = localStorage.getItem('chatMessages');
//     return savedMessages ? JSON.parse(savedMessages) : [];
//   });
//   const [errorMessage, setErrorMessage] = useState(null);

//   const addShapeWithId = useShapeStorage((state) => state.addShapeWithId);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);

//   useEffect(() => {
//     localStorage.setItem('chatMessages', JSON.stringify(messages));
//   }, [messages]);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       checkForKeywords(apiMessage.content); // Check for keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const checkForKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         action(content); // Pass the content to the action
//       }
//     }
//   };

//   const createPlanet = (content) => {
//     console.log('Creating a new planet...');
//     const params = parseParameters(content);
//     if (params) {
//       const { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name } = params;
//       console.log('Planet details:', params);
//       addShapeWithId(id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name);
//     }
//   };

//   const deleteAllShapes = () => {
//     console.log('Deleting all shapes...');
//     clearShapes();
//   };

//   const updateModel = () => {
//     console.log('Updating model...');
//     // Logic to update model
//   };

//   const parseParameters = (content) => {
//     const id = content.match(/id:\s*(\w+)/)?.[1] || `custom-id-${Date.now()}`;
//     const x = parseFloat(content.match(/x:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const y = parseFloat(content.match(/y:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const z = parseFloat(content.match(/z:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const size = content.match(/size:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [1, 32, 32];
//     const type = content.match(/type:\s*(\w+)/)?.[1] || 'dynamic';
//     const group = content.match(/group:\s*(\w+)/)?.[1] || null;
//     const radius = parseFloat(content.match(/radius:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
//     const speed = parseFloat(content.match(/speed:\s*(\d+(\.\d+)?)/)?.[1]) || 1;
//     const rotation = content.match(/rotation:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [0, 0, 0];
//     const rotateReverse = content.match(/rotateReverse:\s*(true|false)/)?.[1] === 'true';
//     const color = content.match(/color:\s*(\w+)/)?.[1] || 'gray';
//     const name = content.match(/name:\s*(\w+)/)?.[1] || 'New Shape';

//     return { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name };
//   };

//   const handleClearChat = () => {
//     setMessages([]);
//     localStorage.removeItem('chatMessages');
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%', marginBottom: '10px' }}>
//         Send
//       </button>
//       <button onClick={handleClearChat} style={{ width: '100%' }}>
//         Clear Chat
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;





// goes into an infinite loop it does all task.

// import React, { useState, useEffect } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed
// import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState(() => {
//     const savedMessages = localStorage.getItem('chatMessages');
//     return savedMessages ? JSON.parse(savedMessages) : [];
//   });
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [actionQueue, setActionQueue] = useState([]);

//   const addShapeWithId = useShapeStorage((state) => state.addShapeWithId);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);

//   useEffect(() => {
//     localStorage.setItem('chatMessages', JSON.stringify(messages));
//   }, [messages]);

//   useEffect(() => {
//     if (actionQueue.length > 0) {
//       runNextAction();
//     }
//   }, [actionQueue]);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       processKeywords(apiMessage.content); // Process the keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const processKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     const actions = [];

//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         const matches = content.split(new RegExp(`(?=${keyword})`, 'gi'));
//         matches.forEach((match) => {
//           if (match.toLowerCase().includes(keyword)) {
//             actions.push(() => action(match.trim()));
//           }
//         });
//       }
//     }

//     console.log('Actions being added to the queue:', actions);
//     setActionQueue((prevQueue) => [...prevQueue, ...actions]); // Append the new actions to the queue
//   };

//   const runNextAction = async () => {
//     if (actionQueue.length === 0) return;

//     const [nextAction, ...remainingActions] = actionQueue;
//     setActionQueue(remainingActions);

//     console.log('Running next action. Remaining actions:', remainingActions.length);
   
//     try {
//       await nextAction();
//     } catch (error) {
//       console.error('Error running action:', error);
//     } finally {
//       if (remainingActions.length > 0) {
//         setTimeout(runNextAction, 0); // Schedule the next action
//       }
//     }
//   };

//   const dequeueAction = () => {
//     setActionQueue([]);
//   };

//   const createPlanet = async (content) => {
//     console.log('Creating a new planet...');
//     const params = parseParameters(content);
//     if (params) {
//       const { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name } = params;
//       console.log('Planet details:', params);
//       await addShapeWithId(id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name);
//     }
//   };

//   const deleteAllShapes = async () => {
//     console.log('Deleting all shapes...');
//     clearShapes();
//   };

//   const updateModel = async () => {
//     console.log('Updating model...');
//     // Logic to update model
//   };

//   const parseParameters = (content) => {
//     const id = content.match(/id:\s*(\w+)/)?.[1] || `custom-id-${Date.now()}`;
//     const x = parseFloat(content.match(/x:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const y = parseFloat(content.match(/y:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const z = parseFloat(content.match(/z:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const size = content.match(/size:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [1, 32, 32];
//     const type = content.match(/type:\s*(\w+)/)?.[1] || 'dynamic';
//     const group = content.match(/group:\s*(\w+)/)?.[1] || null;
//     const radius = parseFloat(content.match(/radius:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
//     const speed = parseFloat(content.match(/speed:\s*(\d+(\.\d+)?)/)?.[1]) || 1;
//     const rotation = content.match(/rotation:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [0, 0, 0];
//     const rotateReverse = content.match(/rotateReverse:\s*(true|false)/)?.[1] === 'true';
//     const color = content.match(/color:\s*(\w+)/)?.[1] || 'gray';
//     const name = content.match(/name:\s*(\w+)/)?.[1] || 'New Shape';

//     return { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name };
//   };

//   const handleClearChat = () => {
//     setMessages([]);
//     localStorage.removeItem('chatMessages');
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%', marginBottom: '10px' }}>
//         Send
//       </button>
//       <button onClick={handleClearChat} style={{ width: '100%' }}>
//         Clear Chat
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;


// // makes mutiple objects but has bug where it runs twice
// import React, { useState, useEffect } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed
// import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState(() => {
//     const savedMessages = localStorage.getItem('chatMessages');
//     return savedMessages ? JSON.parse(savedMessages) : [];
//   });
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [actionQueue, setActionQueue] = useState([]);
//   const [isProcessingQueue, setIsProcessingQueue] = useState(false); // Track if we're processing the queue

//   const addShapeWithId = useShapeStorage((state) => state.addShapeWithId);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);

//   useEffect(() => {
//     localStorage.setItem('chatMessages', JSON.stringify(messages));
//   }, [messages]);

//   useEffect(() => {
//     if (actionQueue.length > 0 && !isProcessingQueue) {
//       setIsProcessingQueue(true);
//       runNextAction();
//     }
//   }, [actionQueue, isProcessingQueue]);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       processKeywords(apiMessage.content); // Process the keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const processKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     const actions = [];

//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         const matches = content.split(new RegExp(`(?=${keyword})`, 'gi'));
//         matches.forEach((match) => {
//           if (match.toLowerCase().includes(keyword)) {
//             actions.push(() => action(match.trim()));
//           }
//         });
//       }
//     }

//     setActionQueue((prevQueue) => [...prevQueue, ...actions]); // Append the new actions to the queue
//   };

//   const runNextAction = async () => {
//     setActionQueue((prevQueue) => {
//       if (prevQueue.length === 0) {
//         setIsProcessingQueue(false);
//         return prevQueue;
//       }

//       const [nextAction, ...remainingActions] = prevQueue;

//       const runAction = async () => {
//         try {
//           await nextAction(); // Await the execution of the next action
//         } catch (error) {
//           console.error('Error running action:', error);
//         } finally {
//           setActionQueue(remainingActions); // Update the action queue with the remaining actions

//           if (remainingActions.length > 0) {
//             setTimeout(runNextAction, 0); // Schedule the next action
//             console.log("ran agian")
//           } else {
//             setIsProcessingQueue(false); // Mark the queue as not being processed
//           }
//         }
//       };

//       runAction();

//       return prevQueue;
//     });
//   };

//   const createPlanet = async (content) => {
//     console.log('Creating a new planet...');
//     const params = parseParameters(content);
//     if (params) {
//       const { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name } = params;
//       await addShapeWithId(id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name);
//     }
//   };

//   const deleteAllShapes = async () => {
//     clearShapes();
//   };

//   const updateModel = async () => {
//     // Logic to update model
//   };

//   const parseParameters = (content) => {
//     const id = content.match(/id:\s*(\w+)/)?.[1] || `custom-id-${Date.now()}`;
//     const x = parseFloat(content.match(/x:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const y = parseFloat(content.match(/y:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const z = parseFloat(content.match(/z:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const size = content.match(/size:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [1, 32, 32];
//     const type = content.match(/type:\s*(\w+)/)?.[1] || 'dynamic';
//     const group = content.match(/group:\s*(\w+)/)?.[1] || null;
//     const radius = parseFloat(content.match(/radius:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
//     const speed = parseFloat(content.match(/speed:\s*(\d+(\.\d+)?)/)?.[1]) || 1;
//     const rotation = content.match(/rotation:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [0, 0, 0];
//     const rotateReverse = content.match(/rotateReverse:\s*(true|false)/)?.[1] === 'true';
//     const color = content.match(/color:\s*(\w+)/)?.[1] || 'gray';
//     const name = content.match(/name:\s*(\w+)/)?.[1] || 'New Shape';

//     return { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name };
//   };

//   const handleClearChat = () => {
//     setMessages([]);
//     localStorage.removeItem('chatMessages');
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%', marginBottom: '10px' }}>
//         Send
//       </button>
//       <button onClick={handleClearChat} style={{ width: '100%' }}>
//         Clear Chat
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;




// // works best
// import React, { useState, useEffect } from 'react';
// import openai from './openaiConfig'; // Adjust the import path as needed
// import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

// const ChatInterface = () => {
//   const [inputText, setInputText] = useState('');
//   const [messages, setMessages] = useState(() => {
//     const savedMessages = localStorage.getItem('chatMessages');
//     return savedMessages ? JSON.parse(savedMessages) : [];
//   });
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [actionQueue, setActionQueue] = useState([]);
//   const [isProcessingQueue, setIsProcessingQueue] = useState(false); // Track if we're processing the queue

//   const addShapeWithId = useShapeStorage((state) => state.addShapeWithId);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);

//   useEffect(() => {
//     localStorage.setItem('chatMessages', JSON.stringify(messages));
//   }, [messages]);

//   useEffect(() => {
//     if (actionQueue.length > 0 && !isProcessingQueue) {
//       runNextAction();
//     }
//   }, [actionQueue, isProcessingQueue]);

//   const handleInputChange = (e) => {
//     setInputText(e.target.value);
//   };

//   const handleSendMessage = async () => {
//     if (!inputText.trim()) return;

//     const userMessage = { role: 'user', content: inputText };
//     setMessages([...messages, userMessage]);

//     try {
//       const response = await sendMessage([...messages, userMessage]);

//       const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
//       setMessages((prevMessages) => [...prevMessages, apiMessage]);
//       setErrorMessage(null); // Clear any previous error message
//       processKeywords(apiMessage.content); // Process the keywords in the response
//     } catch (error) {
//       setErrorMessage(error.message);
//       console.error('Error sending message:', error);
//     } finally {
//       setInputText('');
//     }
//   };

//   const sendMessage = async (messages, retries = 3, delay = 1000) => {
//     try {
//       const response = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: messages,
//       });
//       return response;
//     } catch (error) {
//       if (retries > 0 && error.response && error.response.status === 429) {
//         await new Promise((resolve) => setTimeout(resolve, delay));
//         return sendMessage(messages, retries - 1, delay * 2);
//       } else {
//         throw error;
//       }
//     }
//   };

//   const processKeywords = (content) => {
//     const keywords = {
//       'create planet': createPlanet,
//       'delete all': deleteAllShapes,
//       'update model': updateModel,
//     };
//     const lowerCaseContent = content.toLowerCase();
//     const actions = [];

//     for (const [keyword, action] of Object.entries(keywords)) {
//       if (lowerCaseContent.includes(keyword)) {
//         const matches = content.split(new RegExp(`(?=${keyword})`, 'gi'));
//         matches.forEach((match) => {
//           if (match.toLowerCase().includes(keyword)) {
//             actions.push(() => action(match.trim()));
//           }
//         });
//       }
//     }

//     setActionQueue((prevQueue) => [...prevQueue, ...actions]); // Append the new actions to the queue
//   };

//   // TODO figure out why if not checked for this runs twice per call
//    const runNextAction = async () => {
//     setActionQueue((prevQueue) => {
//       if (prevQueue.length === 0) {
//         setIsProcessingQueue(false);
//         return prevQueue;
//       }

//       const [nextAction, ...remainingActions] = prevQueue;

//       const runAction = async () => {
//         try {
//           await nextAction(); // Await the execution of the next action
//         } catch (error) {
//           console.error('Error running action:', error);
//         } finally {
//           setActionQueue(remainingActions); // Update the action queue with the remaining actions

//           if (remainingActions.length > 0) {
//             setTimeout(runNextAction, 0); // Schedule the next action
//             console.log("ran agian")
//           } else {
//             setIsProcessingQueue(false); // Mark the queue as not being processed
//           }
//         }
//       };

//       runAction();

//       return prevQueue;
//     });
//   };

//   const createPlanet = async (content) => {
//     console.log('Creating a new planet...');
//     const params = parseParameters(content);
//     if (params) {
//       const { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name } = params;
//       await addShapeWithId(id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name);
//     }
//   };

//   const deleteAllShapes = async () => {
//     clearShapes();
//   };

//   const updateModel = async () => {
//     // Logic to update model
//   };

//   const parseParameters = (content) => {
//     const id = content.match(/id:\s*(\w+)/)?.[1] || `custom-id-${Date.now()}`;
//     const x = parseFloat(content.match(/x:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const y = parseFloat(content.match(/y:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const z = parseFloat(content.match(/z:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
//     const size = content.match(/size:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [1, 32, 32];
//     const type = content.match(/type:\s*(\w+)/)?.[1] || 'dynamic';
//     const group = content.match(/group:\s*(\w+)/)?.[1] || null;
//     const radius = parseFloat(content.match(/radius:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
//     const speed = parseFloat(content.match(/speed:\s*(\d+(\.\d+)?)/)?.[1]) || 1;
//     const rotation = content.match(/rotation:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [0, 0, 0];
//     const rotateReverse = content.match(/rotateReverse:\s*(true|false)/)?.[1] === 'true';
//     const color = content.match(/color:\s*(\w+)/)?.[1] || 'gray';
//     const name = content.match(/name:\s*(\w+)/)?.[1] || 'New Shape';

//     return { id, x, y, z, size, type, group, radius, speed, rotation, rotateReverse, color, name };
//   };

//   const handleClearChat = () => {
//     setMessages([]);
//     localStorage.removeItem('chatMessages');
//   };

//   return (
//     <div className="chat-interface">
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.role}`}>
//             {msg.content}
//           </div>
//         ))}
//         {errorMessage && <div className="error">{errorMessage}</div>}
//       </div>
//       <textarea
//         value={inputText}
//         onChange={handleInputChange}
//         placeholder="Enter your message here..."
//         style={{ width: '100%', height: '100px', marginBottom: '10px' }}
//       />
//       <button onClick={handleSendMessage} style={{ width: '100%', marginBottom: '10px' }}>
//         Send
//       </button>
//       <button onClick={handleClearChat} style={{ width: '100%' }}>
//         Clear Chat
//       </button>
//     </div>
//   );
// };

// export default ChatInterface;



import React, { useState, useEffect } from 'react';
import openai from './openaiConfig'; // Adjust the import path as needed
import { useShapeStorage } from '../storage/addShape'; // Adjust the import path as needed

const ChatInterface = () => {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem('chatMessages');
    return savedMessages ? JSON.parse(savedMessages) : [];
  });
  const [errorMessage, setErrorMessage] = useState(null);
  const [actionQueue, setActionQueue] = useState([]);
  const [isProcessingQueue, setIsProcessingQueue] = useState(false); // Track if we're processing the queue

  const addShapeWithId = useShapeStorage((state) => state.addShapeWithId);
  const clearShapes = useShapeStorage((state) => state.clearShapes);

  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (actionQueue.length > 0 && !isProcessingQueue) {
      runNextAction();
    }
  }, [actionQueue, isProcessingQueue]);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText };
    setMessages([...messages, userMessage]);

    try {
      const response = await sendMessage([...messages, userMessage]);

      const apiMessage = { role: 'assistant', content: response.choices[0].message.content };
      setMessages((prevMessages) => [...prevMessages, apiMessage]);
      setErrorMessage(null); // Clear any previous error message
      processKeywords(apiMessage.content); // Process the keywords in the response
    } catch (error) {
      setErrorMessage(error.message);
      console.error('Error sending message:', error);
    } finally {
      setInputText('');
    }
  };

  const sendMessage = async (messages, retries = 3, delay = 1000) => {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: messages,
      });
      return response;
    } catch (error) {
      if (retries > 0 && error.response && error.response.status === 429) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        return sendMessage(messages, retries - 1, delay * 2);
      } else {
        throw error;
      }
    }
  };

  const processKeywords = (content) => {
    const keywords = {
      'create planet': createPlanet,
      'delete all': deleteAllShapes,
      'update model': updateModel,
    };
    const lowerCaseContent = content.toLowerCase();
    const actions = [];

    for (const [keyword, action] of Object.entries(keywords)) {
      if (lowerCaseContent.includes(keyword)) {
        const matches = content.split(new RegExp(`(?=${keyword})`, 'gi'));
        matches.forEach((match) => {
          if (match.toLowerCase().includes(keyword)) {
            actions.push(() => action(match.trim()));
          }
        });
      }
    }

    console.log('Actions being added to the queue:', actions);
    setActionQueue((prevQueue) => [...prevQueue, ...actions]); // Append the new actions to the queue
  };

   const runNextAction = async () => {
    setActionQueue((prevQueue) => {
      if (prevQueue.length === 0) {
        setIsProcessingQueue(false);
        return prevQueue;
      }

      const [nextAction, ...remainingActions] = prevQueue;

      const runAction = async () => {
        try {
          await nextAction(); // Await the execution of the next action
        } catch (error) {
          console.error('Error running action:', error);
        } finally {
          setActionQueue(remainingActions); // Update the action queue with the remaining actions

          if (remainingActions.length > 0) {
            setTimeout(runNextAction, 0); // Schedule the next action
            console.log("ran agian")
          } else {
            setIsProcessingQueue(false); // Mark the queue as not being processed
          }
        }
      };

      runAction();

      return prevQueue;
    });
  };

  const createPlanet = async (content) => {
    console.log('Creating a new planet...');
    const params = parseParameters(content);
    if (params) {
      const { id, x, y, z, size, type, group, radiusX, radiusY, radiusZ, speed, rotation, rotateReverse, color, name } = params;
      console.log('Planet details:', params);
      await addShapeWithId(id, x, y, z, size, type, group, radiusX, radiusY, radiusZ, speed, rotation, rotateReverse, color, name);
    }
  };

  const deleteAllShapes = async () => {
    console.log('Deleting all shapes...');
    clearShapes();
  };

  const updateModel = async () => {
    console.log('Updating model...');
    // Logic to update model
  };

  const parseParameters = (content) => {
    const id = content.match(/id:\s*(\w+)/)?.[1] || `custom-id-${Date.now()}`;
    const x = parseFloat(content.match(/x:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
    const y = parseFloat(content.match(/y:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
    const z = parseFloat(content.match(/z:\s*(-?\d+(\.\d+)?)/)?.[1]) || 0;
    const size = content.match(/size:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [1, 32, 32];
    const type = content.match(/type:\s*(\w+)/)?.[1] || 'dynamic';
    const group = content.match(/group:\s*(\w+)/)?.[1] || null;
    const radiusX = parseFloat(content.match(/radiusX:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
    const radiusY = parseFloat(content.match(/radiusY:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
    const radiusZ = parseFloat(content.match(/radiusZ:\s*(\d+(\.\d+)?)/)?.[1]) || 5;
    const speed = parseFloat(content.match(/speed:\s*(\d+(\.\d+)?)/)?.[1]) || 1;
    const rotation = content.match(/rotation:\s*\[(.*?)\]/)?.[1].split(',').map(parseFloat) || [0, 0, 0];
    const rotateReverse = content.match(/rotateReverse:\s*(true|false)/)?.[1] === 'true';
    const color = content.match(/color:\s*(\w+)/)?.[1] || 'gray';
    const name = content.match(/name:\s*(\w+)/)?.[1] || 'New Shape';

    return { id, x, y, z, size, type, group, radiusX, radiusY, radiusZ, speed, rotation, rotateReverse, color, name };
  };

  const handleClearChat = () => {
    setMessages([]);
    localStorage.removeItem('chatMessages');
  };

  return (
    <div className="chat-interface">
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            {msg.content}
          </div>
        ))}
        {errorMessage && <div className="error">{errorMessage}</div>}
      </div>
      <textarea
        value={inputText}
        onChange={handleInputChange}
        placeholder="Enter your message here..."
        style={{ width: '100%', height: '100px', marginBottom: '10px' }}
      />
      <button onClick={handleSendMessage} style={{ width: '100%', marginBottom: '10px' }}>
        Send
      </button>
      <button onClick={handleClearChat} style={{ width: '100%' }}>
        Clear Chat
      </button>
    </div>
  );
};

export default ChatInterface;
