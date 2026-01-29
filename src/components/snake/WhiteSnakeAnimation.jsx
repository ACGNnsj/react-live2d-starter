import { useState, useRef, useEffect } from 'react';
import './WhiteSnakeAnimation.css';

function WhiteSnakeAnimation() {
    const [glowEffect, setGlowEffect] = useState(true);
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const snakeStateRef = useRef(null);

    // 舌头状态管理
    let tongueIsShowing = false;
    let tongueProgress = 0;
    let tongueTimer = null;

    // 蛇的配置参数
    const snakeConfig = {
        segments: 50,
        segmentLength: 14,
        headFrontTopWidth: 8,
        headFrontBottomWidth: 22,
        headBackTopWidth: 18,
        headLength: 30,
        headSmooth: 8,
        speed: 1, // 慢速游动，适配移动端
        turnFactor: 0.025,
        headOutlineWidth: 1.5,
        bodyBaseWidth: 16,
        tailStartRatio: 0.8,
        minTailWidth: 8,
        // 舌头参数（无穿模）
        tongueLength: 22,
        tongueWidth: 3,
        tongueTipLength: 6,
        tongueExtendTime: 150,
        tongueShowTime: 300,
        tongueMinInterval: 2000,
        tongueMaxInterval: 4000
    };

    // 随机间隔的吐舌定时器
    const initTongueTimer = () => {
        if (tongueTimer) clearTimeout(tongueTimer);

        const randomInterval = Math.random() * (snakeConfig.tongueMaxInterval - snakeConfig.tongueMinInterval) + snakeConfig.tongueMinInterval;

        tongueTimer = setTimeout(() => {
            startTongueAnimation();
        }, randomInterval);
    };

    // 开始单次吐舌动画
    const startTongueAnimation = () => {
        const startTime = Date.now();
        tongueIsShowing = true;

        // 伸出阶段
        const extendInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            if (elapsed >= snakeConfig.tongueExtendTime) {
                tongueProgress = 1;
                clearInterval(extendInterval);

                // 保持阶段
                setTimeout(() => {
                    // 收回阶段
                    const retractStartTime = Date.now();
                    const retractInterval = setInterval(() => {
                        const retractElapsed = Date.now() - retractStartTime;
                        if (retractElapsed >= snakeConfig.tongueExtendTime) {
                            tongueProgress = 0;
                            tongueIsShowing = false;
                            clearInterval(retractInterval);
                            initTongueTimer();
                        } else {
                            tongueProgress = 1 - (retractElapsed / snakeConfig.tongueExtendTime);
                        }
                    }, 16);
                }, snakeConfig.tongueShowTime);
            } else {
                tongueProgress = elapsed / snakeConfig.tongueExtendTime;
            }
        }, 16);
    };

    const initSnake = (canvas) => {
        const ctx = canvas.getContext('2d');
        const snake = [];
        const startX = canvas.width / 2;
        const startY = canvas.height / 2;

        for (let i = 0; i < snakeConfig.segments; i++) {
            snake.push({
                x: startX - i * snakeConfig.segmentLength,
                y: startY,
                angle: 0,
            });
        }

        // 首次吐舌延迟（随机）
        const firstTongueDelay = Math.random() * 1000 + 1000;
        setTimeout(() => {
            startTongueAnimation();
        }, firstTongueDelay);

        return { snake, ctx };
    };

    // 绘制舌头（无穿模）
    const drawTongue = (ctx, headX, headY, headAngle) => {
        if (tongueProgress <= 0.05) return;

        const { tongueLength, tongueWidth, tongueTipLength } = snakeConfig;
        const extendLength = tongueLength * tongueProgress;

        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(headAngle);

        // 舌头样式
        const tongueMainColor = '#ff0000';
        const tongueTipColor = '#ff4d4d';
        const tongueStrokeColor = '#cc0000';

        // 舌头起点（吻部外侧）
        const tongueStartX = snakeConfig.headLength / 2 + 2;

        // 圆角矩形主舌
        const radius = tongueWidth / 2;
        ctx.beginPath();
        ctx.roundRect(
            tongueStartX,
            -tongueWidth / 2,
            extendLength - tongueTipLength,
            tongueWidth,
            radius
        );
        ctx.fillStyle = tongueMainColor;
        ctx.fill();
        ctx.strokeStyle = tongueStrokeColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        // 左舌尖
        ctx.beginPath();
        ctx.moveTo(tongueStartX + extendLength - tongueTipLength, 0);
        ctx.lineTo(tongueStartX + extendLength, -tongueTipLength * 0.8);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = tongueTipColor;
        ctx.stroke();

        // 右舌尖
        ctx.beginPath();
        ctx.moveTo(tongueStartX + extendLength - tongueTipLength, 0);
        ctx.lineTo(tongueStartX + extendLength, tongueTipLength * 0.8);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = tongueTipColor;
        ctx.stroke();

        ctx.restore();
    };

    const drawSnake = (snake, ctx) => {
        // 重置画布状态，避免重影
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 0; i < snake.length; i++) {
            const segment = snake[i];
            const progress = i / snake.length;

            // 身体宽度计算
            let width;
            if (i === 0) {
                width = 0;
            } else if (progress < snakeConfig.tailStartRatio) {
                width = snakeConfig.bodyBaseWidth - (snakeConfig.bodyBaseWidth - snakeConfig.bodyBaseWidth*0.9) * progress;
            } else {
                const tailProgress = (progress - snakeConfig.tailStartRatio) / (1 - snakeConfig.tailStartRatio);
                width = snakeConfig.bodyBaseWidth*0.9 - (snakeConfig.bodyBaseWidth*0.9 - snakeConfig.minTailWidth) * Math.pow(tailProgress, 1.5);
            }

            // 样式设置
            if (glowEffect) {
                const bodyGradient = ctx.createLinearGradient(
                    segment.x - width,
                    segment.y - width,
                    segment.x + width,
                    segment.y + width
                );
                bodyGradient.addColorStop(0, 'rgba(255, 250, 240, 0.8)');
                bodyGradient.addColorStop(0.5, '#ffffff');
                bodyGradient.addColorStop(1, 'rgba(255, 250, 240, 0.8)');

                ctx.shadowBlur = 15;
                ctx.shadowColor = '#fff1d0';
                ctx.fillStyle = bodyGradient;
                ctx.strokeStyle = bodyGradient;
            } else {
                ctx.shadowBlur = 0;
                ctx.fillStyle = '#ffffff';
                ctx.strokeStyle = '#ffffff';
            }

            if (i === 0) {
                // 绘制蛇头
                ctx.save();
                ctx.translate(segment.x, segment.y);
                ctx.rotate(segment.angle);

                // 蛇头样式（保留原效果）
                if (glowEffect) {
                    const headGradient = ctx.createLinearGradient(
                        -snakeConfig.headLength / 2,
                        -snakeConfig.headFrontBottomWidth / 2,
                        snakeConfig.headLength / 2,
                        snakeConfig.headFrontBottomWidth / 2
                    );
                    headGradient.addColorStop(0, 'rgba(255, 253, 245, 1)');
                    headGradient.addColorStop(0.5, '#ffffff');
                    headGradient.addColorStop(1, 'rgba(255, 253, 245, 1)');

                    ctx.shadowBlur = 25;
                    ctx.shadowColor = '#fff5e0';
                    ctx.fillStyle = headGradient;
                }

                // 🔥补全蛇头后半部，保留原有轮廓
                ctx.beginPath();
                ctx.moveTo(
                    snakeConfig.headLength / 2 - 2,
                    -snakeConfig.headFrontTopWidth / 2
                );
                ctx.quadraticCurveTo(
                    snakeConfig.headLength / 2,
                    0,
                    snakeConfig.headLength / 2 - 2,
                    snakeConfig.headFrontTopWidth / 2
                );
                ctx.quadraticCurveTo(
                    snakeConfig.headLength / 3,
                    snakeConfig.headFrontBottomWidth / 2 - snakeConfig.headSmooth/2,
                    0,
                    snakeConfig.headFrontBottomWidth / 2
                );
                // 补全后缘下曲线：让蛇头后半部更饱满
                ctx.quadraticCurveTo(
                    -snakeConfig.headLength / 4,
                    snakeConfig.headBackTopWidth / 2 + snakeConfig.headSmooth/2,
                    -snakeConfig.headLength / 2,
                    snakeConfig.headBackTopWidth / 2
                );
                // 补全后缘中间曲线：连接上下后缘
                ctx.quadraticCurveTo(
                    -snakeConfig.headLength / 2,
                    0,
                    -snakeConfig.headLength / 2,
                    -snakeConfig.headBackTopWidth / 2
                );
                // 补全后缘上曲线：让蛇头后半部更饱满
                ctx.quadraticCurveTo(
                    -snakeConfig.headLength / 4,
                    -snakeConfig.headBackTopWidth / 2 - snakeConfig.headSmooth/2,
                    0,
                    -snakeConfig.headFrontBottomWidth / 2
                );
                ctx.quadraticCurveTo(
                    snakeConfig.headLength / 3,
                    -snakeConfig.headFrontBottomWidth / 2 + snakeConfig.headSmooth/2,
                    snakeConfig.headLength / 2 - 2,
                    -snakeConfig.headFrontTopWidth / 2
                );
                ctx.closePath();
                ctx.fill();

                // 蛇头轮廓线（保留原效果）
                ctx.strokeStyle = glowEffect ? 'rgba(255, 255, 255, 1)' : '#ffffff';
                ctx.lineWidth = snakeConfig.headOutlineWidth;
                ctx.stroke();

                // 蛇眼（保留原青色）
                ctx.fillStyle = '#64B9A9';
                ctx.beginPath();
                ctx.arc(
                    snakeConfig.headLength / 4,
                    -snakeConfig.headFrontBottomWidth / 3,
                    2.5,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
                ctx.beginPath();
                ctx.arc(
                    snakeConfig.headLength / 4,
                    snakeConfig.headFrontBottomWidth / 3,
                    2.5,
                    0,
                    Math.PI * 2
                );
                ctx.fill();

                ctx.restore();

                // 绘制舌头（保留原效果）
                drawTongue(ctx, segment.x, segment.y, segment.angle);
            } else {
                // 绘制蛇身
                ctx.beginPath();
                ctx.moveTo(snake[i - 1].x, snake[i - 1].y);
                ctx.lineTo(segment.x, segment.y);
                ctx.lineWidth = width;
                ctx.stroke();
            }
        }
    };

    const updateSnake = (snake, canvas) => {
        // 更新蛇头位置
        snake[0].angle += (Math.random() - 0.5) * snakeConfig.turnFactor;
        snake[0].x += Math.cos(snake[0].angle) * snakeConfig.speed;
        snake[0].y += Math.sin(snake[0].angle) * snakeConfig.speed;

        // 边界检测
        if (snake[0].x < 0 || snake[0].x > canvas.width) {
            snake[0].angle = Math.PI - snake[0].angle;
        }
        if (snake[0].y < 0 || snake[0].y > canvas.height) {
            snake[0].angle = -snake[0].angle;
        }

        // 更新身体分段
        for (let i = 1; i < snake.length; i++) {
            const prevSegment = snake[i - 1];
            const currentSegment = snake[i];
            const dx = prevSegment.x - currentSegment.x;
            const dy = prevSegment.y - currentSegment.y;
            const angle = Math.atan2(dy, dx);

            currentSegment.x = prevSegment.x - Math.cos(angle) * snakeConfig.segmentLength;
            currentSegment.y = prevSegment.y - Math.sin(angle) * snakeConfig.segmentLength;
            currentSegment.angle = angle;
        }

        return snake;
    };

    const animate = () => {
        const canvas = canvasRef.current;
        if (!canvas || !snakeStateRef.current) return;

        const { snake, ctx } = snakeStateRef.current;
        const updatedSnake = updateSnake(snake, canvas);
        drawSnake(updatedSnake, ctx);

        animationRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // 初始化画布
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            snakeStateRef.current = initSnake(canvas);
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // 初始化蛇和首次吐舌
        snakeStateRef.current = initSnake(canvas);
        animate();

        // 清理函数
        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener('resize', resizeCanvas);
            if (tongueTimer) clearTimeout(tongueTimer);
        };
    }, [glowEffect]);

    return (
        <div className="snake-container"> {/* 改className避免冲突 */}
            <canvas ref={canvasRef} className="snake-canvas" />
            {/*<button*/}
            {/*    className="snake-toggle-btn" // 改className避免冲突*/}
            {/*    onClick={() => setGlowEffect(!glowEffect)}*/}
            {/*>*/}
            {/*    {glowEffect ? '关闭渐变/发光' : '开启渐变/发光'}*/}
            {/*</button>*/}
        </div>
    );
}

export default WhiteSnakeAnimation;
