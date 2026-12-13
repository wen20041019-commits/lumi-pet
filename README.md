# Lumi · Codex 小龙桌宠

## [⬇️ 一键下载 Lumi 最新版（ZIP）](https://github.com/wen20041019-commits/lumi-pet/releases/latest/download/Lumi.zip)

登录有仓库访问权限的 GitHub 账号后，点击上方链接即可下载。完整解压后，双击打开 `index.html`。

Lumi 是一只陪你写代码的 Codex 桌宠。她有一头淡紫色卷发、一双紫眼睛和两只白色小龙角。等你做决定时，她会合起双手歪着头。遇到报错，她会低头沮丧一会儿，再抬起头陪你继续。

![Lumi 动画预览](assets/Lumi.gif)

[发布记录](https://github.com/wen20041019-commits/lumi-pet/releases) · [透明精灵图](assets/Lumi.png) · [视频](assets/Lumi.mp4)

## 表情与动作

Lumi 有 9 组动画和 16 个视线方向。下面的动图展示了她在不同编程场景中的表情。

| 动图 | 动作 | Lumi 在做什么 |
| :---: | :---: | --- |
| ![待机](assets/emotes/idle.gif) | **待机** | 微笑着眨眨眼，安静地陪你写代码。 |
| ![向右跑](assets/emotes/running-right.gif) | **向右跑** | 笑着迈开步子，卷发一路飘向左边。 |
| ![向左跑](assets/emotes/running-left.gif) | **向左跑** | 转身向左跑，小翅膀跟着步子轻轻晃动。 |
| ![挥手](assets/emotes/waving.gif) | **挥手** | 张嘴一笑，举起小手跟你打招呼。 |
| ![跳跃](assets/emotes/jumping.gif) | **跳跃** | 先蹲下，再张开双臂跳起来，庆祝测试通过。 |
| ![沮丧](assets/emotes/failed.gif) | **沮丧** | 遇到报错时低下头、闭上眼，再慢慢抬起头。 |
| ![等待](assets/emotes/waiting.gif) | **等待** | 把双手合在胸前，歪着头等你拿主意。 |
| ![思考](assets/emotes/running.gif) | **思考** | 手指抵着下巴，垂眼沉思，像在琢磨下一行代码。 |
| ![检查](assets/emotes/review.gif) | **检查** | 侧着头眯起眼，像在仔细核对刚改过的代码。 |

## 离线试玩

这是桌宠的独立预览版。你可以手动切换表情，网页不会读取 Codex 任务状态。

浏览器可离线播放，无需安装依赖。请保留 assets 文件夹和网页的相对位置。

选择动作循环播放，点击小龙可跳跃一次。「环视」按顺序播放 16 个方向，「跟随」根据鼠标或触点位置改变视线。

## 文件与修改

- `index.html` 包含页面布局和样式。
- `player.js` 控制帧时长、动作切换和指针方向。修改 durations 可调整节奏，单位为毫秒。
- `assets/Lumi.png` 是已通过 ChatGPT Pets v2 验证的透明精灵图。整图 1536 × 2288，每格 192 × 208，共 8 列、11 行。
- 前九行依次是待机、向右跑、向左跑、挥手、跳跃、沮丧、等待、思考和检查，帧数分别为 6、8、8、4、5、8、6、6、6。
- 最后两行从正上方开始，顺时针每隔 22.5° 一帧。替换图片时沿用相同布局，空格保持透明。
- GIF 和 MP4 是预先导出的演示，替换 PNG 后需要单独更新。

此项目提供独立网页播放器源码和成品素材。打开网页不会改变 ChatGPT 账号中的宠物设置。
