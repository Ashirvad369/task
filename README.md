# ChatGPT Clone

A modern, responsive chat interface built with HTML, CSS, and JavaScript that mimics the ChatGPT experience.

## Features

- 🎨 **Modern UI Design** - Beautiful gradient backgrounds with glassmorphism effects
- 💬 **Real-time Chat** - Interactive chat interface with typing indicators
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices
- 💾 **Chat History** - Automatically saves conversations in your browser
- 🔄 **New Chat** - Start fresh conversations anytime
- 🗑️ **Clear History** - Remove all chat history when needed
- ⌨️ **Keyboard Shortcuts** - Press Enter to send messages (Shift+Enter for new line)
- 🎭 **AI Responses** - Simulated AI responses with contextual understanding

## How to Use

1. **Open the Application**
   - Double-click `index.html` to open in your web browser
   - Or drag and drop `index.html` into your browser window

2. **Start Chatting**
   - Type your message in the input field at the bottom
   - Press Enter or click the send button to send your message
   - The AI will respond with a simulated response

3. **Manage Chats**
   - Click "New Chat" to start a fresh conversation
   - View your chat history in the left sidebar
   - Click on any previous chat to continue it
   - Use "Clear History" to remove all saved conversations

4. **Keyboard Shortcuts**
   - `Enter` - Send message
   - `Shift + Enter` - New line in message
   - `Tab` - Navigate between elements

## File Structure

```
chatgpt-clone/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Customization

### Changing Colors
Edit the CSS variables in `styles.css` to customize the color scheme:

```css
/* Main gradient background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Button colors */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding Real AI Integration
To connect to a real AI service, replace the `generateAIResponse()` function in `script.js` with an API call:

```javascript
async function generateAIResponse(userMessage) {
    try {
        const response = await fetch('YOUR_AI_API_ENDPOINT', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_KEY'
            },
            body: JSON.stringify({ message: userMessage })
        });
        
        const data = await response.json();
        return data.response;
    } catch (error) {
        return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
    }
}
```

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (not supported)

## Local Storage

The application uses your browser's local storage to save chat history. This means:
- Your conversations are saved locally on your device
- They persist between browser sessions
- They're not shared with any external servers
- Clearing browser data will remove your chat history

## Troubleshooting

### Chat Not Working
- Make sure JavaScript is enabled in your browser
- Check the browser console for any error messages
- Try refreshing the page

### Styling Issues
- Ensure all three files (`index.html`, `styles.css`, `script.js`) are in the same folder
- Check that the CSS file is properly linked in the HTML

### Mobile Issues
- The interface is designed to be responsive
- If you experience issues, try rotating your device or refreshing the page

## Future Enhancements

- [ ] Voice input and output
- [ ] File upload support
- [ ] Multiple AI personalities
- [ ] Export chat history
- [ ] Dark/light theme toggle
- [ ] Markdown support in messages
- [ ] Code syntax highlighting

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for improvements!

---

**Note**: This is a demonstration project. The AI responses are simulated and not connected to any real AI service. For production use, integrate with an actual AI API like OpenAI, Anthropic, or similar services.
