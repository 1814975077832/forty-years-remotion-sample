# 四十年的便利贴 · Remotion 源码示例

这是 2.5D 纸艺动画短片《四十年的便利贴》的公开代码节选，展示如何用 React、TypeScript 和 Remotion 把场景、音轨和动效绑到同一条帧时间轴。

| 文件 | 内容 |
| --- | --- |
| [src/Film.tsx](src/Film.tsx) | 预加载素材、按帧组织音轨、音量淡出 |
| [src/components/Stage.tsx](src/components/Stage.tsx) | 按当前帧选择场景，并计算场内相对帧 |
| [src/motion.ts](src/motion.ts) | 可复现的随机值、带边界的插值和镜头缩放 |

这里是原工程的源码节选，不是完整成片工程，不能单独运行；没有收录完整分镜、声音、视频或其他素材。
