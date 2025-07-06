class PaintManager {
    constructor() {
        this.paintState = {
            tool: 'brush',
            color: '#000000',
            isDrawing: false,
            ctx: null
        };
        this.setupPaint();
    }

    setupPaint() {
        const canvas = document.getElementById('paint-canvas');
        const ctx = canvas.getContext('2d');
        this.paintState.ctx = ctx;
        
        // Set initial canvas state
        ctx.strokeStyle = this.paintState.color;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        
        // Tool selection
        document.querySelectorAll('.paint-tool').forEach(tool => {
            tool.addEventListener('click', (e) => {
                document.querySelectorAll('.paint-tool').forEach(t => t.classList.remove('active'));
                tool.classList.add('active');
                this.paintState.tool = tool.dataset.tool;
            });
        });
        
        // Color selection
        document.querySelectorAll('.color-picker').forEach(picker => {
            picker.addEventListener('click', (e) => {
                this.paintState.color = picker.dataset.color;
                ctx.strokeStyle = this.paintState.color;
            });
        });
        
        // Drawing events
        canvas.addEventListener('mousedown', (e) => {
            this.paintState.isDrawing = true;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ctx.beginPath();
            ctx.moveTo(x, y);
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (this.paintState.isDrawing) {
                const rect = canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                ctx.lineTo(x, y);
                ctx.stroke();
                
                // Broadcast paint data
                window.multiplayerManager.sendMessage({
                    type: 'paint',
                    tool: this.paintState.tool,
                    color: this.paintState.color,
                    x: x,
                    y: y,
                    drawing: true
                });
            }
        });
        
        canvas.addEventListener('mouseup', () => {
            this.paintState.isDrawing = false;
        });
    }

    handleRemotePaint(data) {
        if (data.clientId === window.multiplayerManager.room.clientId) return;
        
        const canvas = document.getElementById('paint-canvas');
        const ctx = canvas.getContext('2d');
        
        ctx.strokeStyle = data.color;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        
        if (data.drawing) {
            ctx.lineTo(data.x, data.y);
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.moveTo(data.x, data.y);
        }
    }
}