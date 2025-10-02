import { useRef, useEffect, useCallback } from 'react';

interface Player {
    x: number;
    y: number;
    color: string;
    width: number;
    height: number;
}

interface Camera {
    x: number;
    y: number;
}

function App() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const playerRef = useRef<Player>({
        x: 100,
        y: 100,
        width: 32,
        height: 32,
        color: '#FF6B6B'
    });
    const cameraRef = useRef<Camera>({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>(0);
    const keysRef = useRef<Set<string>>(new Set());

    const render = useCallback((ctx: CanvasRenderingContext2D) => {
        // Clear canvas
        ctx.fillStyle = '#4B5320';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        
        // Save context for camera transform
        ctx.save();
        
        // Apply camera transform (move world relative to camera)
        ctx.translate(-cameraRef.current.x, -cameraRef.current.y);
        
        // Draw grid background
        const gridSize = 50;
        ctx.strokeStyle = '#5A6B2A';
        ctx.lineWidth = 1;
        
        // Calculate grid bounds based on camera position
        const startX = Math.floor(cameraRef.current.x / gridSize) * gridSize;
        const startY = Math.floor(cameraRef.current.y / gridSize) * gridSize;
        const endX = startX + ctx.canvas.width + gridSize;
        const endY = startY + ctx.canvas.height + gridSize;
        
        // Draw vertical lines
        for (let x = startX; x <= endX; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, startY);
            ctx.lineTo(x, endY);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = startY; y <= endY; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
        }
        
        // Draw player
        const player = playerRef.current;
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);
        
        // Add border
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(player.x, player.y, player.width, player.height);
        
        // Restore context
        ctx.restore();
    }, []);

    const gameLoop = useCallback(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
                // Handle movement
                const moveSpeed = 1;
                const player = playerRef.current;
                const keys = keysRef.current;
                
                if (keys.has('w') || keys.has('arrowup')) {
                    player.y = Math.max(0, player.y - moveSpeed);
                }
                if (keys.has('s') || keys.has('arrowdown')) {
                    player.y = Math.min(canvas.height - player.height, player.y + moveSpeed);
                }
                if (keys.has('a') || keys.has('arrowleft')) {
                    player.x = Math.max(0, player.x - moveSpeed);
                }
                if (keys.has('d') || keys.has('arrowright')) {
                    player.x = Math.min(canvas.width - player.width, player.x + moveSpeed);
                }
                
                // Log player position
                console.log(`Player position: x=${player.x}, y=${player.y}`);
                
                // Update camera to follow player (center player on screen)
                cameraRef.current.x = player.x + player.width / 2 - canvas.width / 2;
                cameraRef.current.y = player.y + player.height / 2 - canvas.height / 2;
                
                render(ctx);
            }
        }
        animationFrameRef.current = requestAnimationFrame(gameLoop);
    }, [render]);

    useEffect(() => {
        gameLoop();
        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [gameLoop]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            keysRef.current.add(e.key.toLowerCase());
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            keysRef.current.delete(e.key.toLowerCase());
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    return (
        <>
            <canvas ref={canvasRef} width={1000} height={1000}></canvas>
        </>
    )
}

export default App
