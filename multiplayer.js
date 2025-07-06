class MultiplayerManager {
    constructor() {
        this.room = null;
    }

    async initialize() {
        // Initialize WebSocket connection
        this.room = new WebsimSocket();
        await this.room.initialize();
        
        // Set up event handlers
        this.setupMultiplayer();
        
        // Initialize presence
        this.room.updatePresence({
            cursorX: 0,
            cursorY: 0,
            activeWindow: null
        });
    }

    setupMultiplayer() {
        // Subscribe to presence changes
        this.room.subscribePresence((presence) => {
            this.updatePlayerCursors();
            this.updatePlayersList();
        });

        // Handle chat messages
        this.room.onmessage = (event) => {
            const data = event.data;
            switch (data.type) {
                case 'chat':
                    window.chatManager.displayChatMessage(data.username, data.message);
                    break;
                case 'paint':
                    window.paintManager.handleRemotePaint(data);
                    break;
                case 'recycle-bin-icon-change':
                    window.desktop.handleRemoteRecycleBinIconChange(data);
                    break;
            }
        };
    }

    updateCursorPosition(x, y) {
        if (this.room) {
            this.room.updatePresence({
                cursorX: x,
                cursorY: y
            });
        }
    }

    updatePlayerCursors() {
        const cursorsContainer = document.getElementById('cursors-container');
        cursorsContainer.innerHTML = '';

        Object.entries(this.room.presence).forEach(([clientId, presence]) => {
            if (clientId !== this.room.clientId && presence.cursorX !== undefined) {
                const cursor = document.createElement('div');
                cursor.className = 'player-cursor';
                cursor.dataset.username = this.room.peers[clientId]?.username || 'Unknown';
                cursor.style.left = presence.cursorX + 'px';
                cursor.style.top = presence.cursorY + 'px';
                cursorsContainer.appendChild(cursor);
            }
        });
    }

    updatePlayersList() {
        const container = document.getElementById('players-container');
        container.innerHTML = '';

        Object.entries(this.room.peers).forEach(([clientId, peer]) => {
            const playerItem = document.createElement('div');
            playerItem.className = 'player-item';
            
            const avatar = document.createElement('img');
            avatar.className = 'player-avatar';
            avatar.src = peer.avatarUrl;
            
            const username = document.createElement('span');
            username.textContent = peer.username;
            
            playerItem.appendChild(avatar);
            playerItem.appendChild(username);
            container.appendChild(playerItem);
        });
    }

    sendMessage(data) {
        if (this.room) {
            this.room.send(data);
        }
    }
}