import React, {useEffect, useRef, useState} from 'react'
// MUI核心组件导入
import {
    Button,
    Stack,
    CssBaseline, // 重置浏览器默认样式，必加
    AppBar,      // 顶部导航栏
    Toolbar,     // 导航栏内容容器
    Typography,  // 文本展示组件
    Container,   // 主体内容容器（自适应宽）
    Box,         // 通用布局容器
    Paper, Grow, Link, Divider        // 卡片容器（优化文本展示体验）
} from '@mui/material';
import {createTheme, ThemeProvider} from '@mui/material/styles';
// import './styles/CustomScroll.css'

// 1. 自定义主题（替换成你想要的颜色）
const customTheme = createTheme({
    palette: {
        // 主色（比如替换成你喜欢的深蓝色，替代默认的蓝色）
        primary: {
            main: '#E4F2EE', // 主色核心值（必填）
            light: '#CEF8EE', // 浅色调（可选，组件hover/高亮时用）
            dark: '#B2BEDB',  // 深色调（可选，组件激活时用）
        },
        // 次色（比如替换成粉色）
        secondary: {
            main: '#e91e63',
        },
        // 可选：修改文本色
        text: {
            primary: '#333333', // 主要文本色（默认黑色）
            secondary: '#666666', // 次要文本色（默认灰色）
        },
        // 可选：修改背景色
        background: {
            default: '#1B8187', // 页面默认背景色
            paper: '#ffffff',   // 卡片/纸张背景色
        },
    },
});

// 可选：导入图标（比如顶部导航的菜单/关闭图标）
import MenuIcon from '@mui/icons-material/Menu';
import Live2DCharacter from './components/Live2DCharacter/Live2DCharacter.jsx'
import IconCangshu from "./components/iconfont/IconCangshu.jsx";
import IconEyu from "./components/iconfont/IconEyu.jsx";
import IconTuzi from "./components/iconfont/IconTuzi.jsx";
import IconGengduomaochong from "./components/iconfont/IconGengduomaochong.jsx";
import IconSnake from "./components/iconfont/IconSnake.jsx";
import WhiteSnakeAnimation from "./components/snake/WhiteSnakeAnimation.jsx";
import SnowBackground from "./components/snow/SnowBackground.jsx";

// import '@vidstack/react/player/styles/base.css';
// import '@vidstack/react/player/styles/plyr/theme.css';
// import {MediaPlayer, MediaProvider, Title} from '@vidstack/react';
// import {PlyrLayout, plyrLayoutIcons} from '@vidstack/react/player/layouts/plyr';
import WavesurferPlayer from '@wavesurfer/react'
// import Timeline from 'wavesurfer.js/dist/plugins/timeline.esm.js'
// import WaveformPlayer from "./components/wave";
// import { MusicPlayer } from "./components/wave/wave.css";
import './components/wave/wave.css'

// // Define plugins outside the component
// const plugins = [
//     Timeline.create({
//         container: '#timeline',
//     }),
// ]
import {useSnackbar} from 'notistack';

const App = () => {
    // const [wavesurfer, setWavesurfer] = useState(null)
    // const [isPlaying, setIsPlaying] = useState(false)
    //
    const {enqueueSnackbar} = useSnackbar();
    let wsRef = useRef(null);
    let songs = useRef(null)
    let listenedSongs = useRef(new Set())
    const [song, setSong] = useState('Emily Bindiger - forest.mp3')
    const [hidden, setHidden] = useState(true)


    const initApp = () => {
        // 请求构建时生成的清单文件（无需下载实际资源）
        const response = fetch('./assets/asset-list.json').then(response => {
            response.json().then(fileNames => {
                console.log('assets目录下的资源：', fileNames);
                songs.current = new Set(fileNames)
            });
        })
        response.catch(error => {
            songs.current = new Set()
            console.error('Error fetching asset list:', error);
        });
    };

    useEffect(() => {
        initApp(); // 调用只执行一次的函数
        // 可选：组件卸载时的清理逻辑（比如销毁播放器）
        return () => {
            // 页面关闭/卸载时执行
        };
    }, []); // 空数组 = 仅挂载执行，无依赖、不重复


    const onReady = (ws, duration) => {
        ws.setVolume(0.1)
        ws.play()
        console.log(duration)
        wsRef.current = ws

        // enqueueSnackbar(duration.toString(), {
        //     variant: 'warning',
        // });
    }
    const onClick = () => {
        listenedSongs.current.add(song)
        songs.current.delete(song)
        if (songs.current.size === 0) {
            songs.current = listenedSongs.current
            listenedSongs.current = new Set()
        }
        let rndSong = Array.from(songs.current)[Math.floor(Math.random() * songs.current.size)]
        wsRef.current.setSrc(`./assets/music/${rndSong}`)
        wsRef.current.play()
        setSong(rndSong)
    }
    //
    // const onPlayPause = () => {
    //     wavesurfer && wavesurfer.playPause()
    // }
    return (
        <ThemeProvider theme={customTheme}>
            <Box sx={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
                <CssBaseline/>
                <SnowBackground/>
                <WhiteSnakeAnimation/>
                <AppBar position="fixed">
                    <Toolbar
                        sx={{
                            minHeight: '30px!important', // 自定义整体高度（默认是 64px），可设为具体数值/rem/em
                            paddingY: 0,   // 清空上下内边距（可选，进一步精准控制高度）
                            paddingX: 1,   // 保留左右内边距，避免内容贴边
                            // 可选：强制固定高度（替代 minHeight）
                            // height: 48,
                        }}
                    >
                        <MenuIcon sx={{mr: 2}}/>
                        <Typography variant="h6" flexGrow={1} sx={{
                            display: 'flex',  // 核心：启用flex布局，子元素并排
                            gap: 1,           // 可选：图标间的间距（1=8px）
                            alignItems: 'center' // 可选：垂直居中，避免图标错位
                        }}><IconCangshu size={20}/><IconEyu size={"20"}/></Typography>
                        <Typography sx={{
                            display: 'flex',  // 核心：启用flex布局，子元素并排
                            gap: 1,           // 可选：图标间的间距（1=8px）
                            alignItems: 'center' // 可选：垂直居中，避免图标错位
                        }}><IconTuzi size="20"/><IconGengduomaochong size={20}/></Typography>
                    </Toolbar>
                </AppBar>


                <Box component="main" sx={{flexGrow: 1, pt: 8, pb: 2, paddingTop: '30px'}}>
                    <Box id={"waveform-container"}>
                        <WavesurferPlayer
                            height={55}
                            // backend="WebAudio"
                            waveColor="rgba(255, 94, 148, 0.5)"
                            progressColor='rgba(255, 255, 255, 0.8)'
                            fillParent={true}
                            cursorColor={'#ffffff'}
                            cursorWidth={3}
                            barWidth={3}
                            barGap={1}
                            barRadius={5}
                            minPxPerSec={50}
                            interact={true}
                            url="./assets/music/Emily Bindiger - forest.mp3"
                            autoplay={false}
                            onReady={onReady}
                            onFinish={onClick}
                            // onPlay={() => setIsPlaying(true)}
                            // onPause={() => setIsPlaying(false)}
                            // plugins={plugins}
                            mediaControls={true}
                        />
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2} // 文本和按钮的间距
                            sx={{
                                width: '100%',
                                justifyContent: 'center', // 整体水平居中
                                margin: '8px 0', // 和播放器保持间距
                            }}
                        >
                            <Typography
                                variant="subtitle1"
                                color="text.secondary"
                                sx={{
                                    // 核心：和播放器一致的样式
                                    color: '#fff !important', // 白色文字（和播放器控件文字一致）
                                    fontSize: '14px !important', // 适配扁窄控制栏的字体大小
                                    fontWeight: 500, // 轻微加粗，更醒目
                                    backgroundColor: '#0f766e', // 和播放器面板一致的深青色背景
                                    padding: '4px 8px', // 内边距，和播放器控件对齐
                                    borderRadius: '4px', // 圆角，和播放器控件一致
                                    // display: 'inline-block', // 保证一行展示，不占整行
                                    whiteSpace: 'nowrap', // 强制不换行
                                    overflow: 'hidden', // 超长文本隐藏
                                    textOverflow: 'ellipsis', // 超长文本显示省略号
                                    lineHeight: '1.4', // 行高适配扁窄高度
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.1)', // 轻微阴影，和播放器控件呼应
                                    // 新增居中核心样式
                                    display: 'block', // 转为块级元素（才能居中）
                                    width: 'fit-content', // 宽度适配文本，不占整行
                                    margin: '0 auto', // 水平居中（核心）
                                    textAlign: 'center', // 文本内部居中（兜底）
                                }}
                            >
                                {song.replace(/\.(mp3|ogg|wav|flac|aac)$/i, '')}
                            </Typography>
                            <Button
                                variant="contained"
                                size="small" // 适配文本高度
                                onClick={onClick}
                                sx={{
                                    // 核心：和播放器/文本样式统一
                                    backgroundColor: '#0f766e', // 同色系深青色
                                    color: '#fff', // 白色文字
                                    borderRadius: '4px', // 统一圆角
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.1)', // 同层级阴影
                                    padding: '4px 12px', // 适配文本内边距
                                    height: 'fit-content', // 高度适配文本
                                    '&:hover': {
                                        backgroundColor: '#0d6962', // hover深色，符合MUI交互规范
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.15)', // hover增强阴影
                                    },
                                    '&:active': {
                                        backgroundColor: '#0b5b55', // 点击更深色
                                    },
                                }}
                            >
                                换一首
                            </Button>
                        </Stack>
                        {/*<div id="timeline"/>*/}
                        {/*<button onClick={onPlayPause}>
                        {isPlaying ? 'Pause' : 'Play'}
                    </button>*/}
                        {/*<WaveformPlayer />;*/}
                    </Box>

                    <Container maxWidth="lg" className="custom-scrollbar" hidden={hidden} sx={{
                        maxHeight: 600, // 等价于 max-height: 600px
                        height: '100%', // 可选：让容器高度自适应内容，但不超过maxHeight
                        overflow: 'auto', // 内容超出时显示滚动条（避免内容溢出）
                    }}>
                        <Grow
                            in={!hidden}
                            style={{transformOrigin: '0 0 0'}}
                            {...(hidden ? {} : {timeout: 2000})}
                        >
                            <Paper elevation={2} sx={{p: 4, my: 3, textIndent: '2em',}}>
                                {/* 标题替换为 ⬛ */}
                                <Typography variant="h4" gutterBottom sx={{textIndent: 0}}>⬛⬛⬛⬛：</Typography>

                                {/* 正文全部替换为 ⬛ 占位符 */}
                                <Typography variant="body1" sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Divider sx={{
                                    borderColor: '#000000', // 颜色
                                    // borderWidth: 1, // 厚度
                                    // borderStyle: 'dashed', // 样式：solid（实线，默认）/dashed（虚线）/dotted（点线）
                                }}/>

                                <Typography variant="body1" sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography variant="body1" sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography variant="body1" sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                <Typography sx={{wordBreak: "break-word"}}>
                                    ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
                                </Typography>

                                {/* 保留交互提示文字，不替换 */}
                                <Link href="https://player.acgmn.asia/" variant="h5"
                                      sx={{"vertical-align": "top"}}><IconSnake
                                    style={{display: "inline-block", "vertical-align": "top"}}
                                    size={"30"}/>⬛⬛⬛⬛！</Link>
                            </Paper>
                        </Grow>
                        {/*    /!*<MediaPlayer src="./assets/music/Battle Cry.mp3">
                        {/*        <MediaProvider/>*/}
                        {/*        <Title />*/}
                        {/*        <PlyrLayout icons={plyrLayoutIcons}/>*/}
                        {/*    </MediaPlayer>*!/*/}

                    </Container>
                </Box>

                {/* ========== 核心修改：限定可视区域，只显示canvas左上角 ========== */}
                <Box sx={{
                    position: 'fixed',
                    bottom: 20,
                    right: 20,
                    zIndex: 1000,
                    transform: 'translateZ(0)',
                    WebkitTransform: 'translateZ(0)',
                    // 1. 限定可视区域大小（只显示150x200的左上角区域）
                    width: '450px',   // 可视宽度：只露150px
                    height: '450px',  // 可视高度：只露200px
                    overflow: 'hidden', // 2. 隐藏超出这个区域的部分
                    pointerEvents: 'none',
                }}>
                    {/* 3. 调整canvas的偏移，让非左上角区域移出可视区 */}
                    <Box sx={{
                        position: 'relative',
                        // 假设canvas原本是200x300，想只显示左上角150x200：
                        // 向右/向下偏移0（如果想更少，比如只露100x150，就设left: -50px, top: -50px）
                        left: 0,    // 可设负值让canvas右移，比如left: -20px → 左边少显示20px
                        top: 0,     // 可设负值让canvas下移，比如top: -30px → 上边少显示30px
                    }}>
                        <Live2DCharacter modelPath="./assets/live2d/mizuki/mizuki.model3.json" onLoad={() => {
                            // enqueueSnackbar('模型加载完成', {
                            //     variant: 'warning',
                            // });
                            setHidden(false)
                        }}/>
                    </Box>
                </Box>
            </Box>
        </ThemeProvider>
    )
};

export default App