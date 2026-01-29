import { useRef, useEffect } from 'react';
import './SnowBackground.css';

function SnowBackground() {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const snowflakesRef = useRef([]);

    // 雪花配置参数（可按需调整）
    const snowConfig = {
        count: 80, // 雪花数量
        minSize: 2, // 最小尺寸
        maxSize: 6, // 最大尺寸
        minSpeed: 0.5, // 最小下落速度
        maxSpeed: 2, // 最大下落速度
        driftFactor: 0.3, // 左右漂移幅度
        windSpeed: 0.02, // 风速（随机左右吹）
    };

    // 初始化雪花
    const initSnowflakes = (canvas) => {
        const ctx = canvas.getContext('2d');
        const snowflakes = [];

        for (let i = 0; i < snowConfig.count; i++) {
            snowflakes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * (snowConfig.maxSize - snowConfig.minSize) + snowConfig.minSize,
                speed: Math.random() * (snowConfig.maxSpeed - snowConfig.minSpeed) + snowConfig.minSpeed,
                drift: Math.random() * snowConfig.driftFactor * 2 - snowConfig.driftFactor,
                opacity: Math.random() * 0.7 + 0.3, // 透明度 0.3-1.0
                windOffset: Math.random() * Math.PI * 2, // 风力偏移（让漂移更自然）
            });
        }

        snowflakesRef.current = snowflakes;
        return ctx;
    };

    // 绘制雪花
    const drawSnowflakes = (ctx) => {
        const canvas = ctx.canvas;
        // 清空画布
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const snowflakes = snowflakesRef.current;
        // 更新并绘制每个雪花
        for (let i = 0; i < snowflakes.length; i++) {
            const flake = snowflakes[i];

            // 更新位置：下落 + 左右漂移（模拟风）
            flake.y += flake.speed;
            flake.x += flake.drift + Math.sin(flake.windOffset + Date.now() * 0.001) * snowConfig.windSpeed;
            flake.windOffset += 0.01;

            // 雪花超出画布后重置
            if (flake.y > canvas.height) {
                flake.y = -flake.size;
                flake.x = Math.random() * canvas.width;
                flake.opacity = Math.random() * 0.7 + 0.3;
            }

            // 绘制雪花（圆形渐变，模拟真实雪花的通透感）
            ctx.save();
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.size / 2, 0, Math.PI * 2);

            // 渐变填充（中心亮，边缘透）
            const gradient = ctx.createRadialGradient(
                flake.x, flake.y, 0,
                flake.x, flake.y, flake.size / 2
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${flake.opacity})`);
            gradient.addColorStop(1, `rgba(255, 255, 255, ${flake.opacity * 0.2})`);

            ctx.fillStyle = gradient;
            ctx.fill();
            ctx.restore();
        }
    };

    // 动画循环
    const animate = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        drawSnowflakes(ctx);
        animationRef.current = requestAnimationFrame(animate);
    };

    // 生命周期管理
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // 适配窗口大小
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initSnowflakes(canvas);
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // 初始化雪花并启动动画
        initSnowflakes(canvas);
        animate();

        // 清理函数（防止内存泄漏）
        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    return (
        <div className="snow-container">
            <canvas ref={canvasRef} className="snow-canvas" />
        </div>
    );
}

export default SnowBackground;