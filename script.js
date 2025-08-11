// Chat state management
let chatHistory = [];
let currentChatId = null;
let isTyping = false;

// DOM elements
const messageInput = document.getElementById('messageInput');
const chatContainer = document.getElementById('chatContainer');
const chatHistoryContainer = document.getElementById('chatHistory');
const sendButton = document.querySelector('.send-btn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadChatHistory();
    autoResizeTextarea();
    focusInput();
});

// Auto-resize textarea
function autoResizeTextarea() {
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
}

// Focus input on load
function focusInput() {
    messageInput.focus();
}

// Handle Enter key press
function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Send message function
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message || isTyping) return;

    // Add user message to chat
    addMessage(message, 'user');
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Save to chat history
    saveToChatHistory(message, 'user');
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
        hideTypingIndicator();
        const aiResponse = generateAIResponse(message);
        addMessage(aiResponse, 'ai');
        saveToChatHistory(aiResponse, 'ai');
    }, 1000 + Math.random() * 2000); // Random delay for realism
}

// Add message to chat
function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    
    if (sender === 'user') {
        avatar.innerHTML = '<i class="fas fa-user"></i>';
    } else {
        avatar.innerHTML = '<i class="fas fa-robot"></i>';
    }
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    if (typeof content === 'string') {
        messageContent.innerHTML = `<p>${escapeHtml(content)}</p>`;
    } else {
        messageContent.innerHTML = content;
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);
    
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    if (isTyping) return;
    
    isTyping = true;
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-indicator-message';
    typingDiv.id = 'typingIndicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = '<i class="fas fa-robot"></i>';
    
    const typingContent = document.createElement('div');
    typingContent.className = 'message-content';
    typingContent.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(typingContent);
    
    chatContainer.appendChild(typingDiv);
    scrollToBottom();
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
    isTyping = false;
}

// Generate AI response (simulated)
function generateAIResponse(userMessage) {
    const responses = [
        "That's an interesting question! Let me think about it...",
        "I understand what you're asking. Here's what I think...",
        "Great question! Based on my knowledge, I'd say...",
        "I'm glad you asked that. Let me explain...",
        "That's a fascinating topic. Here's my perspective...",
        "I appreciate you bringing this up. Let me share my thoughts...",
        "That's a really good point. I think...",
        "Interesting perspective! Here's what I would suggest...",
        "I see what you mean. Let me elaborate on that...",
        "That's a thoughtful question. My response would be..."
    ];
    
    // Simple keyword-based responses
    if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
        return "Hello! How can I assist you today? I'm here to help with any questions or topics you'd like to discuss.";
    }
    
    if (userMessage.toLowerCase().includes('how are you')) {
        return "I'm functioning well, thank you for asking! I'm ready to help you with whatever you need. What would you like to talk about?";
    }
    
    if (userMessage.toLowerCase().includes('thank')) {
        return "You're very welcome! I'm happy to help. Is there anything else you'd like to know or discuss?";
    }
    
    if (userMessage.toLowerCase().includes('bye') || userMessage.toLowerCase().includes('goodbye')) {
        return "Goodbye! It was great chatting with you. Feel free to come back anytime if you have more questions!";
    }
    
    if (userMessage.toLowerCase().includes('help')) {
        return "I'm here to help! You can ask me about anything - from general knowledge questions to creative writing, coding help, or just casual conversation. What would you like to know?";
    }
    
    // Random response for other messages
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    return randomResponse + " " + generateContextualResponse(userMessage);
}

// Generate contextual response
function generateContextualResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    if (message.includes('weather')) {
        return "I can't check real-time weather data, but I can help you understand weather patterns or discuss climate-related topics!";
    }
    
    if (message.includes('time')) {
        return "I don't have access to real-time clocks, but I can help you with time-related calculations or discuss the concept of time!";
    }
    
    if (message.includes('code') || message.includes('programming')) {
        return "I'd be happy to help with programming concepts, code reviews, or explaining algorithms! What specific programming topic interests you?";
    }
    
    if (message.includes('book') || message.includes('read')) {
        return "I love discussing books and literature! What genres or authors do you enjoy? I can recommend books or discuss literary themes.";
    }
    
    if (message.includes('music')) {
        return "Music is wonderful! I can discuss different genres, composers, or help you explore new musical styles. What kind of music do you like?";
    }
    
    return "I'm always learning and growing, so I'd love to explore this topic with you. What specific aspect would you like to dive deeper into?";
}

// Save message to chat history
function saveToChatHistory(content, sender) {
    if (!currentChatId) {
        currentChatId = Date.now().toString();
    }
    
    const message = {
        id: Date.now().toString(),
        content: content,
        sender: sender,
        timestamp: new Date().toISOString(),
        chatId: currentChatId
    };
    
    chatHistory.push(message);
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    updateChatHistoryDisplay();
}

// Load chat history from localStorage
function loadChatHistory() {
    const saved = localStorage.getItem('chatHistory');
    if (saved) {
        chatHistory = JSON.parse(saved);
        updateChatHistoryDisplay();
    }
}

// Update chat history display in sidebar
function updateChatHistoryDisplay() {
    chatHistoryContainer.innerHTML = '';
    
    // Group messages by chat
    const chatGroups = {};
    chatHistory.forEach(msg => {
        if (!chatGroups[msg.chatId]) {
            chatGroups[msg.chatId] = [];
        }
        chatGroups[msg.chatId].push(msg);
    });
    
    // Display chat summaries
    Object.keys(chatGroups).forEach(chatId => {
        const messages = chatGroups[chatId];
        const firstUserMessage = messages.find(msg => msg.sender === 'user');
        
        if (firstUserMessage) {
            const chatItem = document.createElement('div');
            chatItem.className = 'chat-history-item';
            chatItem.onclick = () => loadChat(chatId);
            
            const preview = firstUserMessage.content.length > 50 
                ? firstUserMessage.content.substring(0, 50) + '...' 
                : firstUserMessage.content;
            
            chatItem.textContent = preview;
            chatHistoryContainer.appendChild(chatItem);
        }
    });
}

// Load a specific chat
function loadChat(chatId) {
    currentChatId = chatId;
    chatContainer.innerHTML = '';
    
    // Add welcome message
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'message ai-message';
    welcomeDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <h3>Chat History</h3>
            <p>Here's your previous conversation:</p>
        </div>
    `;
    chatContainer.appendChild(welcomeDiv);
    
    // Load messages for this chat
    const chatMessages = chatHistory.filter(msg => msg.chatId === chatId);
    chatMessages.forEach(msg => {
        addMessage(msg.content, msg.sender);
    });
}

// Start new chat
function startNewChat() {
    currentChatId = null;
    chatContainer.innerHTML = '';
    
    // Add welcome message
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'message ai-message';
    welcomeDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <h3>Hello! I'm your AI assistant.</h3>
            <p>How can I help you today? You can ask me anything - from coding questions to creative writing, or just have a casual conversation.</p>
        </div>
    `;
    chatContainer.appendChild(welcomeDiv);
}

// Clear chat history
function clearChatHistory() {
    if (confirm('Are you sure you want to clear all chat history? This action cannot be undone.')) {
        chatHistory = [];
        localStorage.removeItem('chatHistory');
        updateChatHistoryDisplay();
        startNewChat();
    }
}

// Scroll to bottom of chat
function scrollToBottom() {
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add some sample responses for better interaction
const sampleQuestions = [
    "What's the weather like?",
    "Can you help me with coding?",
    "Tell me a joke",
    "What's your favorite book?",
    "How do you work?"
];

// Add sample questions to welcome message (optional enhancement)
function addSampleQuestions() {
    const sampleDiv = document.createElement('div');
    sampleDiv.className = 'message ai-message';
    sampleDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <h3>Try asking me:</h3>
            <div style="margin-top: 10px;">
                ${sampleQuestions.map(q => `<div style="margin: 5px 0; padding: 8px; background: rgba(102, 126, 234, 0.1); border-radius: 6px; cursor: pointer;" onclick="askSampleQuestion('${q}')">${q}</div>`).join('')}
            </div>
        </div>
    `;
    chatContainer.appendChild(sampleDiv);
}

// Ask sample question
function askSampleQuestion(question) {
    messageInput.value = question;
    sendMessage();
}
