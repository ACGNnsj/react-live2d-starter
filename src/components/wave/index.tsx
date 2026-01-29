import React, { useRef, useEffect } from 'react';
import WaveSurfer from 'wavesurfer.js';

const styles = `
  .wave-container {
    width: 100%;
    max-width: 1200px;
    height: 150px;
    margin: 20px auto;
    background: linear-gradient(135deg, #0d9488, #14b8a6);
    border-radius: 12px;
    overflow: visible;
    box-shadow: 0 0 30px rgba(0, 255, 213, 0.3);
    position: relative;
    padding-bottom: 40px; /* 给扁控制栏留空间 */
  }
  #waveform {
    width: 100% !important;
    height: 100%;
  }
  .wave-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(#fff 1px, transparent 1px),
      radial-gradient(#fff 1px, transparent 1px);
    background-size: 40px 40px;
    background-position: 0 0, 20px 20px;
    opacity: 0.15;
    animation: float 15s linear infinite;
    z-index: 0;
  }
  @keyframes float {
    0% { background-position: 0 0, 20px 20px; }
    100% { background-position: 40px 40px, 60px 60px; }
  }
  /* 音量按钮样式 */
  .volume-btn {
    position: absolute;
    bottom: 8px;
    right: calc(50% - 120px); /* 和600px宽的控制栏对齐 */
    width: 80px;
    height: 28px;
    line-height: 28px;
    background: #ff5e98;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    text-align: center;
    margin-left: 10px;
  }
  .volume-btn:hover {
    background: #ff4488;
  }
`;

const WaveformPlayer: React.FC = () => {
    const waveformRef = useRef<HTMLDivElement>(null);
    let wavesurfer: WaveSurfer | null = null;

    useEffect(() => {
        if (waveformRef.current) {
            wavesurfer = WaveSurfer.create({
                container: waveformRef.current,
                height: 66,
                width: '100%',
                fillParent: true,
                minPxPerSec: 50,
                waveColor: 'rgba(255, 94, 148, 0.5)',
                progressColor: 'rgba(255, 255, 255, 0.8)',
                cursorColor: '#ffffff',
                cursorWidth: 3,
                barWidth: 3,
                barGap: 1,
                barRadius: 5,
                mediaControls: true,
                url: './assets/music/Battle Cry.mp3',
                autoplay: true,
                interact: true,
                backend: 'MediaElement',
            });

            // 仅初始化设置初始音量，不维护任何状态
            wavesurfer.on('ready', () => {
                console.log('音频加载成功！波形长度正常');
                wavesurfer.setVolume(0.1); // 初始30%，仅此一次
            });

            wavesurfer.on('error', (err) => {
                alert(`加载失败：${err}，检查音频路径是否正确！`);
            });
        }

        return () => {
            if (wavesurfer) wavesurfer.destroy();
        };
    }, []);

    // 核心修复：点击时实时获取真实音量，不依赖任何状态
    const printVolume = () => {
        if (!wavesurfer) return;
        // 实时调用getVolume()获取当前真实音量，不是读状态！
        const realVolume = wavesurfer.getVolume();
        console.log(`当前音频真实音量：${realVolume}（0-1范围，1=100%）`);
        alert(`当前真实音量：${(realVolume * 100).toFixed(1)}%`);
    };

    return (
        <>
            <style>{styles}</style>
            <div className="wave-container">
                <div ref={waveformRef} id="waveform" />
                <button className="volume-btn" onClick={printVolume}>
                    打印真实音量
                </button>
            </div>
        </>
    );
};

export default WaveformPlayer;