class Windows95Desktop {
    constructor() {
        this.recycleBinIcons = [
            '/Empty Recycle Bin.ico',
            '/Empty Recycle Bin (1).ico',
            '/Recycle Bin with paper.ico',
            '/Recycle Bin with paper (1).ico',
            '/Recycle Bin with folder.ico',
            '/Recycle Bin with folder (1).ico',
            '/Recycle Bin with document.ico',
            '/Recycle Bin with document (1).ico',
            '/Recycle Bin with torned document and program.ico',
            '/Recycle Bin with torned document and program (1).ico',
            '/Recycle Bin with torned documents.ico',
            '/Recycle Bin with torned documents (1).ico',
            '/Recycle Bin with folder and document.ico',
            '/Recycle Bin with folder and document (1).ico'
        ];
        this.currentRecycleBinIconIndex = 0;
        
        this.init();
    }

    async init() {
        // Initialize all managers
        window.loginManager = new LoginManager();
        window.multiplayerManager = new MultiplayerManager();
        window.windowManager = new WindowManager();
        window.paintManager = new PaintManager();
        window.chatManager = new ChatManager();
        window.uiManager = new UIManager();
        window.taskbarManager = new TaskbarManager(window.windowManager, window.multiplayerManager);
        
        console.log('Login screen ready');
    }

    async initializeDesktop() {
        // Play startup sound
        window.uiManager.playStartupSound();
        
        // Show welcome dialog
        window.uiManager.showWelcomeDialog();
        
        // Initialize multiplayer
        await window.multiplayerManager.initialize();
        
        // Start recycle bin animation
        this.startRecycleBinAnimation();
        
        // Position windows randomly
        window.windowManager.positionWindows();
        
        console.log('Windows 95 Desktop initialized');
    }

    handleRemoteRecycleBinIconChange(data) {
        if (data.clientId === window.multiplayerManager.room.clientId) return;
        
        const iconElement = document.getElementById('recycle-bin-icon');
        iconElement.src = this.recycleBinIcons[data.iconIndex];
        this.currentRecycleBinIconIndex = data.iconIndex;
    }

    changeRecycleBinIcon() {
        this.currentRecycleBinIconIndex = (this.currentRecycleBinIconIndex + 1) % this.recycleBinIcons.length;
        const iconElement = document.getElementById('recycle-bin-icon');
        iconElement.src = this.recycleBinIcons[this.currentRecycleBinIconIndex];
        
        // Broadcast icon change to other players
        window.multiplayerManager.sendMessage({
            type: 'recycle-bin-icon-change',
            iconIndex: this.currentRecycleBinIconIndex
        });
    }

    startRecycleBinAnimation() {
        // Change recycle bin icon every 10 seconds automatically
        setInterval(() => {
            this.changeRecycleBinIcon();
        }, 10000);
    }
}