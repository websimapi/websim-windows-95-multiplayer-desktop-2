class WindowManager {
    constructor() {
        this.activeWindow = null;
        this.windowZIndex = 1000;
        this.dragState = {
            isDragging: false,
            element: null,
            startX: 0,
            startY: 0,
            offsetX: 0,
            offsetY: 0
        };
        this.setupWindowEvents();
    }

    setupWindowEvents() {
        // Window controls
        document.querySelectorAll('.window-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const window = e.target.closest('.window');
                if (button.classList.contains('close')) {
                    this.closeWindow(window);
                } else if (button.classList.contains('minimize')) {
                    this.minimizeWindow(window);
                } else if (button.classList.contains('maximize')) {
                    this.maximizeWindow(window);
                }
            });
        });

        // Window dragging - only from title bar
        document.querySelectorAll('.title-bar').forEach(header => {
            header.addEventListener('mousedown', (e) => {
                // Only start dragging if clicking directly on the title bar, not on buttons
                if (!e.target.closest('.title-bar-controls')) {
                    this.startDrag(e, header.parentElement);
                }
            });
        });

        // Global mouse events
        document.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
        });

        document.addEventListener('mouseup', () => {
            this.handleMouseUp();
        });
    }

    openWindow(windowId) {
        const window = document.getElementById(windowId + '-window');
        if (window) {
            window.style.display = 'block';
            this.bringToFront(window);
            window.taskbarManager.addToTaskbar(window);
        } else {
            console.error(`Window with ID '${windowId}-window' not found.`);
        }
    }

    closeWindow(window) {
        window.style.display = 'none';
        if (window.taskbarManager) {
            window.taskbarManager.removeFromTaskbar(window);
        }
    }

    minimizeWindow(window) {
        window.style.display = 'none';
    }

    maximizeWindow(window) {
        // Simple maximize - just make it large
        window.style.width = '80%';
        window.style.height = '80%';
        window.style.left = '10%';
        window.style.top = '10%';
    }

    bringToFront(window) {
        // Remove active class from all windows
        document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
        
        // Add active class and bring to front
        window.classList.add('active');
        window.style.zIndex = ++this.windowZIndex;
        this.activeWindow = window;
    }

    startDrag(e, element) {
        this.dragState.isDragging = true;
        this.dragState.element = element;
        this.dragState.startX = e.clientX;
        this.dragState.startY = e.clientY;
        
        const rect = element.getBoundingClientRect();
        
        // Special handling for welcome dialog which has transform: translate(-50%, -50%)
        if (element.id === 'welcome-dialog') {
            // Remove the transform and set absolute positioning
            element.style.transform = 'none';
            element.style.position = 'absolute';
            element.style.left = rect.left + 'px';
            element.style.top = rect.top + 'px';
        }
        
        this.dragState.offsetX = e.clientX - rect.left;
        this.dragState.offsetY = e.clientY - rect.top;
        
        this.bringToFront(element);
        e.preventDefault();
    }

    handleMouseMove(e) {
        if (this.dragState.isDragging && this.dragState.element) {
            const newX = e.clientX - this.dragState.offsetX;
            const newY = e.clientY - this.dragState.offsetY;
            
            this.dragState.element.style.left = Math.max(0, newX) + 'px';
            this.dragState.element.style.top = Math.max(0, newY) + 'px';
        }
    }

    handleMouseUp() {
        this.dragState.isDragging = false;
        this.dragState.element = null;
    }

    positionWindows() {
        const windows = document.querySelectorAll('.window:not(#welcome-dialog)');
        windows.forEach((window, index) => {
            const x = 50 + (index * 30);
            const y = 50 + (index * 30);
            window.style.left = x + 'px';
            window.style.top = y + 'px';
        });
    }
}