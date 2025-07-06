class UIManager {
    constructor() {
        this.setupUIEvents();
    }

    setupUIEvents() {
        // Desktop icon double-click
        document.querySelectorAll('.desktop-icon').forEach(icon => {
            icon.addEventListener('dblclick', (e) => {
                const windowId = icon.dataset.window;
                window.windowManager.openWindow(windowId);
            });
        });

        // Special handling for recycle bin - change icon on single click
        document.querySelector('.desktop-icon[data-window="recycle-bin"]').addEventListener('click', (e) => {
            if (e.detail === 1) { // Single click
                window.desktop.changeRecycleBinIcon();
            }
        });

        // Mouse tracking for multiplayer cursors
        document.addEventListener('mousemove', (e) => {
            window.multiplayerManager.updateCursorPosition(e.clientX, e.clientY);
        });

        // Click outside to close start menu
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#start-button') && !e.target.closest('#start-menu')) {
                document.getElementById('start-menu').style.display = 'none';
            }
        });
    }

    showWelcomeDialog() {
        const welcomeDialog = document.getElementById('welcome-dialog');
        welcomeDialog.style.display = 'block';
        
        // Set up close button
        document.getElementById('welcome-close').addEventListener('click', () => {
            welcomeDialog.style.display = 'none';
        });
        
        // Close button in title bar
        welcomeDialog.querySelector('.window-button.close').addEventListener('click', () => {
            welcomeDialog.style.display = 'none';
        });
    }

    playStartupSound() {
        const audio = document.getElementById('startup-sound');
        if (audio) {
            audio.volume = 0.5;
            audio.play().catch(e => {
                console.log('Could not play startup sound:', e);
            });
        }
    }
}