class ChatManager {
    constructor() {
        this.setupChat();
    }

    setupChat() {
        // Chat functionality
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendChatMessage();
            }
        });

        document.getElementById('send-button').addEventListener('click', () => {
            this.sendChatMessage();
        });
    }

    sendChatMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        
        if (message) {
            window.multiplayerManager.sendMessage({
                type: 'chat',
                message: message,
                username: window.multiplayerManager.room.peers[window.multiplayerManager.room.clientId]?.username || 'Unknown'
            });
            
            input.value = '';
        }
    }

    displayChatMessage(username, message) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message';
        
        const time = new Date().toLocaleTimeString();
        messageDiv.innerHTML = `<span class="username">${username}</span>: ${message} <span style="color: #666; font-size: 10px;">${time}</span>`;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}