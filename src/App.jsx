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
// import { MusicPlayer } from "./components/player";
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
                                <Typography variant="h4" gutterBottom sx={{textIndent: 0}}>致毛蛋蛋：</Typography>
                                <Typography variant="body1" sx={{wordBreak: "break-word"}}>
                                    现在看到这段字的话，右下角live2d应该已经加载出来了吧，因为我图片素材处理得很糙，还会有穿模，动作也不多。之前你跟我提到这个的时候，我还试了一下，但是三分钟就放弃了，现在发现咬咬牙好歹还是能弄出个东西来的。唉，忍不住感叹一下我是否因为类似的情况错过太多了呢。
                                </Typography>
                                <Divider sx={{
                                    borderColor: '#000000', // 颜色
                                    // borderWidth: 1, // 厚度
                                    // borderStyle: 'dashed', // 样式：solid（实线，默认）/dashed（虚线）/dotted（点线）
                                }}/>
                                <Typography variant="body1" sx={{wordBreak: "break-word"}}>
                                    宝宝，我还是决定把一些出于各种原因没能传达的话写下来，希望你能看完。
                                    现在回想起来，我还是很怀念每天能听到你分享的各色见闻与吐槽。我想我从很久之前开始就乐于当一个倾听者，喜欢获知各种各样的故事，无论是看动画、漫画，还是玩游戏，我往往更关注故事本身。
                                </Typography>
                                <Typography variant="body1"
                                            sx={{wordBreak: "break-word"}}> 我记得在你第一次来我家之前我说过以后会更加坦诚、有什么事都说出来，很遗憾也很可悲的是，这很难做到，而我显然也没能做到。有时候，我自己都不禁感慨我的性格有点太别扭了，这确实引起过不少麻烦，旁人看来可能会觉得很自我。（啊，校对的时候想了一下，我自己都有点受不了我自己了，爱耍小性子，得理不饶人，有时又在莫名其妙的地方抠门）</Typography>
                                <Typography
                                    sx={{wordBreak: "break-word"}}> 第一次线下见到宝宝的时候你在cos黑子，我当时找到地方（记得是怪兽club？）的时候真的有点愣住了，说出来你可能不信，我当时发自内心地认为就算不是最还原的这也是最好看的黑子，可以说是被迷住了。这个我好像没有说过，其实我之前微信头像一直没有换过，用了十来年炮姐，所以我其实心里有想过如果我们能这样一起出cos就好了。
                                    说起来，宝宝那次准备去海底世界时穿的lo服真的特别漂亮，亲眼看到的时候真的被惊艳到了，真的很对不起，当时因为我闹脾气而没能去成海底世界也没有拍任何照片，最后只看了《向阳·花》以及吃了有点怪的椰子鸡，但是说实话即使这样还是挺开心的（不要打我），可能对我来说两个人一起干啥都挺愉快的。</Typography>
                                <Typography
                                    variant="body1"> 总是会想起过去的各种片段——在早餐店二楼靠墙角的座位上边吃面条边听着你给我讲刚看的小说里的桥段，虽然老实说那次去的那家店不算太好吃，但回想起来还是觉得这种日常既珍贵又让人会心一笑；还有之前一天晚上，我们俩为了去找能拍照的落地窗我们跑遍了周围一圈，虽然听起来可能有点傻，但我真的很喜欢这种两个人进行秘密探险的感觉；要说最让我记忆犹新的还是那次去景区找你，之前从来没有过夜里在山上溜达的经历，虽然一开始没找到路还误入一个仓库模样的地方最后被狗叫吓跑，但还是觉得好有意思，特别是最终成功和你碰面后真的特别开心。</Typography>
                                <Typography> 那次你约我去看电影之前一段时间，我爸给我介绍了他朋友的同学的公司，问我要不要试一试，我感觉还不错就准备了一段时间，当时正好感觉时间差不多了，不知道对方会不会周末联系我。我当时就在纠结要不要先去看电影，然后就没有先回你，但是就看到比较尬的表情包加上那段时间心境比较烦躁就没过脑子决定不回了。至于那时候我为什么比较烦躁，其实我自己也难以分析清楚具体原因，现在回忆起来可能是由于之前的一些不愉快心里一直没有放下，加上那段时间经常出差遇到不少烦心事，而且出差费一直垫着连之前的报销都没有发下来，下意识地就越来越烦躁。（回头又想了想，是我太敏感神经质呢，还是因为潜意识里觉得付出没有对等的回应和重视而沮丧呢）但我知道这都不是我态度不好并且没有后续解释的理由，真的很抱歉。而且很残念的是，我以为宝宝是过阳历生日的，结果没能来得及准备礼物和祝福。</Typography>
                                <Typography> 后来我们去live的时候，我又没能控制好情绪而扫了兴。虽然这是最近的一次，但我反而记得不是那么清楚，可能因为潜意识里不想想起让情况更加糟糕的那些细节。说起来我自己都觉得好笑，想想大概还是那天早上吧，就是因为听到你让我一边玩去，又感觉你对我有点爱答不理的，就有点应激了，虽然后面你跟我说来了姨妈，但我还没能收敛起自己的负面情绪。其实，因为当时已经很久没见面了，我心里既期待又有些惶恐，真的害怕没有下一次了。现在想来的话，这可能有点像一开始那次你说不跟我玩了，我心里真的很害怕但又不敢确认，结果反而只能无能狂怒让事情更糟。而且那天都没怎么吃东西，不知道有没有心态影响的因素，那家店好几个菜感觉分量都变少了，特别是辣子鸡全是胡椒，然后我还忘掉了吃蒜蓉虾，剩了好多有点残念。虽然只是我的猜测，但我感觉没吃饱这一点就像火上浇油似的，让宝宝更不爽了，后来看到你发的去成都出差吃的朋友圈感觉更加羞愧了。唉，明明去之前你那么期待，又一次弄砸了。</Typography>
                                <Typography> 其实，在站台等高铁的时候，我听到你抱怨不想上班的时候其实深有感触，每天大部分时间不是在路上就是在工位上，属于自己的整段时间只有回家后的那一小段，这样的日子一直重复真的是非常折磨。所以我一直在准备换一个离家近并且工资高一点的工作，这样我们就有更多时间一起玩，而且你也不用那么辛苦工作了。</Typography>
                                <Typography> 说来，这些天频繁视奸（X）你的抖音之类的，仿佛又回到了刚认识的时候，我当时简直就像唤醒了沉睡的侦探之魂一样，有点沉浸其中了，结果买了一堆怪怪的东西送给你，嗨，不知道是不是都被出掉了呢。</Typography>
                                <Typography>记得当初你问过我喜欢你什么，我说你可爱又有趣，我真的是这么觉得的，但是我好像带来了太多的烦恼与泪水，啊，我真的好像帮宝宝找回笑脸与元气，还想再看你穿龙袍睡衣（X）。</Typography>
                                <Typography> 虽然我不知道你看完之后事情会怎样，但我真的不想在此刻迎来故事的终章，毕竟我都没亲眼见过宝宝的兔子洞和兽装呢，啊啊啊。如果有如果，我一定会更加珍视真正重要之物，一定会尽快带你逃离这庸常的生活。</Typography>
                                <Link href="https://player.acgmn.asia/" variant="h5"
                                      sx={{"vertical-align": "top"}}><IconSnake
                                    style={{display: "inline-block", "vertical-align": "top"}}
                                    size={"30"}/>点我点我！</Link>
                            </Paper>
                        </Grow>
                        {/*    /!*<MediaPlayer src="./assets/music/Battle Cry.mp3">*/}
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
