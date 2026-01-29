import React, {useEffect, useRef, useState} from 'react';
import {loadLive2DModel} from './utils/live2dLoader.jsx';
import {Live2dController} from './utils/Live2dController.jsx';
import './Live2DCharacter.module.css';
import {Box, Skeleton, Typography} from '@mui/material';
// 加载中的Live2D容器骨架屏
const Live2DSkeleton = () => (
    <Box sx={{width: 200, height: 300, borderRadius: 2}}>
        <Skeleton variant="rectangular" width="100%" height="100%" animation="wave"/>
        <Typography sx={{mt: 2}}>
            <Skeleton variant="text" width="80%"/>
        </Typography>
    </Box>
);

// 你的Live2D组件：只改resize和容器绑定，其余全不动
const Live2DCharacter = ({modelPath, onLoad}) => {
    const canvasRef = useRef(null);
    // const containerRef = useRef(null);// 容器的ref（漏写的部分）
    const [isLoading, setIsLoading] = useState(true);
    const animationFrameId = useRef(null);
    const loadedModelRef = useRef(null);
    const controllerRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) {
            console.error('Canvas element not found.');
            return;
        }

        const gl = canvas.getContext('webgl', {alpha: true, premultipliedAlpha: true});
        if (!gl) {
            console.error('Failed to get WebGL context.');
            return;
        }

        // ========== 唯一改动1：resize适配canvas自身显示尺寸（非全屏） ==========
        const resize = () => {
            // 取canvas的显示尺寸（右下角容器给的200x300），不是全屏
            const displayWidth = canvas.offsetWidth;
            const displayHeight = canvas.offsetHeight;
            // canvas绘制尺寸 = 显示尺寸（避免模糊）
            canvas.width = displayWidth;
            canvas.height = displayHeight;
            // console.log('view port:', displayWidth, displayHeight)
            gl.viewport(0, 0, canvas.width, canvas.height);
        };
        resize();
        window.addEventListener('resize', resize);

        // ========== 你的核心逻辑：一行没动 ==========
        const renderLoop = () => {
            gl.clearColor(0.0, 0.0, 0.0, 0.0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            if (loadedModelRef.current) {
                loadedModelRef.current.updateAndDraw(gl);
            }
            animationFrameId.current = window.requestAnimationFrame(renderLoop);
        };

        (async () => {
            try {
                const model = await loadLive2DModel(gl, modelPath);
                loadedModelRef.current = model;
                controllerRef.current = new Live2dController(canvas, loadedModelRef);
                controllerRef.current.attach();
                // ========== 关键：触发位置 ==========
                setIsLoading(false); // 标记加载完成（UI层面）
                // 启动渲染循环
                animationFrameId.current = window.requestAnimationFrame(renderLoop);
                // 套一层requestAnimationFrame，确保第一帧渲染完成后触发
                requestAnimationFrame(() => {
                    setTimeout(onLoad, 3000)
                });
            } catch (e) {
                console.error('Failed to initialize Live2D model', e);
            }
        })();

        return () => {
            window.removeEventListener('resize', resize);
            if (controllerRef.current) controllerRef.current.detach();
            if (animationFrameId.current) window.cancelAnimationFrame(animationFrameId.current);
            if (loadedModelRef.current) loadedModelRef.current.release();
        };
    }, [modelPath]);

    return (
        <div
            style={{
                position: 'fixed',
                left: '-100px',
                top: '-80px',
                zIndex: 9999,
                // 新增这2行：解决移动端fixed跑偏
                transform: 'translateZ(0)',
                WebkitTransform: 'translateZ(0)',
                // 可选：手机端缩小尺寸
                width: '0px',
                height: '0px'
            }}
        >
            <canvas
                // onLoad={() => onLoad()}
                ref={canvasRef}
                style={{
                    width: '900px',
                    height: '900px',
                    display: 'block',
                    border: 'none',
                    background: 'transparent',
                    // pointerEvents: 'none',
                }}
            />
            {isLoading && (
                <Live2DSkeleton/>
                // <div
                //     style={{
                //         position: 'absolute',
                //         inset: 0,
                //         display: 'flex',
                //         alignItems: 'center',
                //         justifyContent: 'center',
                //         color: '#6200ee',
                //         pointerEvents: 'none'
                //     }}
                // >
                //     Loading...
                // </div>
            )}
        </div>
    );
};

export default Live2DCharacter;