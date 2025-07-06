class TaskbarManager {
    constructor(windowManager, multiplayerManager) {
        this.windowManager = windowManager;
        this.multiplayerManager = multiplayerManager;
        this.setupTaskbar();
    }

    setupTaskbar() {
        // Start button
        document.getElementById('start-button').addEventListener('click', () => {
            this.toggleStartMenu();
        });

        // Start menu items
        document.querySelectorAll('.start-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleStartMenuClick(e);
            });
        });

        // Start clock
        this.updateClock();
    }

    addToTaskbar(window) {
        const windowId = window.id;
        const title = window.querySelector('.title-bar-text').textContent;
        
        // Check if already in taskbar
        if (document.getElementById('taskbar-' + windowId)) return;
        
        const taskbarItem = document.createElement('div');
        taskbarItem.className = 'taskbar-program button';
        taskbarItem.id = 'taskbar-' + windowId;
        taskbarItem.textContent = title;
        
        taskbarItem.addEventListener('click', () => {
            if (window.style.display === 'none') {
                window.style.display = 'block';
                this.windowManager.bringToFront(window);
            } else {
                this.windowManager.bringToFront(window);
            }
        });
        
        document.getElementById('taskbar-programs').appendChild(taskbarItem);
    }

    removeFromTaskbar(window) {
        const taskbarItem = document.getElementById('taskbar-' + window.id);
        if (taskbarItem) {
            taskbarItem.remove();
        }
    }

    toggleStartMenu() {
        const startMenu = document.getElementById('start-menu');
        const isVisible = startMenu.style.display === 'block';
        startMenu.style.display = isVisible ? 'none' : 'block';
    }

    handleStartMenuClick(e) {
        const action = e.target.dataset.action;
        
        switch (action) {
            case 'about':
                alert('Windows 95 Multiplayer Desktop\n\nA nostalgic multiplayer experience!\n\nConnected players: ' + Object.keys(this.multiplayerManager.room.peers).length);
                break;
            case 'shutdown':
                if (confirm('Are you sure you want to shut down Windows?')) {
                    document.body.style.background = '#000';
                    document.body.innerHTML = '<div style="color: white; text-align: center; padding: 50px; font-size: 24px;">It\'s now safe to turn off your computer.</div>';
                }
                break;
        }
        
        document.getElementById('start-menu').style.display = 'none';
    }

    updateClock() {
        const clock = document.getElementById('taskbar-clock');
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        clock.textContent = time;
        
        setTimeout(() => this.updateClock(), 1000);
    }
}