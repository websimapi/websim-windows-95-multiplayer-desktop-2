class LoginManager {
    constructor() {
        this.isLoggedIn = false;
        this.setupLoginScreen();
    }

    setupLoginScreen() {
        const loginOk = document.getElementById('login-ok');
        const loginCancel = document.getElementById('login-cancel');
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');

        loginOk.addEventListener('click', () => {
            this.handleLogin();
        });

        loginCancel.addEventListener('click', () => {
            this.handleCancel();
        });

        // Allow Enter key to login
        usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleLogin();
            }
        });

        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleLogin();
            }
        });

        // Focus on username field
        usernameInput.focus();
    }

    async handleLogin() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        // Simple validation - accept any username, any password (or empty)
        if (!username) {
            alert('Please enter a user name.');
            return;
        }

        // Hide login screen
        document.getElementById('login-screen').style.display = 'none';
        
        // Show desktop and taskbar
        document.getElementById('desktop').style.display = 'block';
        document.getElementById('taskbar').style.display = 'flex';
        
        this.isLoggedIn = true;
        
        // Trigger desktop initialization
        if (window.desktop) {
            await window.desktop.initializeDesktop();
        }
    }

    handleCancel() {
        // Just close the window or show shutdown message
        if (confirm('Are you sure you want to cancel login?')) {
            document.body.style.background = '#000';
            document.body.innerHTML = '<div style="color: white; text-align: center; padding: 50px; font-size: 24px;">Login cancelled.</div>';
        }
    }
}