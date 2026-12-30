# 韦舒媛 · AI 互动产品与体验设计作品集

- [新版作品集](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/) · 插画、移动网格与点击星星动效。
- [旧版作品集](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/old-version.html) · 改版前的版式。

完整的静态网站源码与媒体文件，无需安装依赖。双击 `index.html` 或 `old-version.html` 可以本地浏览对应版本；将整个文件夹发送给别人，对方也可以解压后打开。

## 精选项目与作品资料

新版和旧版的精选项目依次为 [共生深海](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#symbiosis)、[包个饺子](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#dumpling-lab)、HellyCat 洗猫猫、KIN//X 和你说我猜。前两件作品也会出现在「近期作品」和「内容与交互」筛选结果里，每页只展示一次。

两版共用 `studies.js`、`studies.css` 和 `assets/studies/`。新增资料均可在「内容与交互」中阅读。

- [裂隙之外](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#digital-equity) 包含手机录屏、海报和滑动叙事流程。共同创作者为韦舒媛、罗艺钒。
- [古世界语的呢喃](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#ancient-type) 包含字体短片、字形推演、笔画规范、摄影海报和两张动态海报。
- [CAVE · 眼见为实](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#cave) 包含动画正片、原画、可逐幅查看的洞穴场景和两张海报。

## 近期作品

[新版](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#recent) · [旧版](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/old-version.html#recent)

两个入口共用 `recent.js`、`recent.css` 和 `assets/recent/`。在作品筛选中选择「近期作品」可查看本次更新的全部作品。每个作品都可以用下表的片段地址进入详情。

| 分类 | 作品详情 |
| --- | --- |
| 内容与交互 · 互动艺术 | [共生深海](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#symbiosis)、[包个饺子](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#dumpling-lab)、[热梗闲谈](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#meme-stage)、[饺子立体书](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#jiaozi-book) |
| 学习体验 | [追光实验室](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#light-lab)、[第一股](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#first-share) |
| 手机游戏 | [Mewmino 喵喵藏藏](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#mewmino)（[直接试玩](https://shuyuanwei4-jpg.github.io/snow-kitty/?v=23&lang=zh)）、[花灵衣橱](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#satin-bloom)、[落日车神](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#sunset-rush)、[雪夜配对邮局](https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/#santa-pairs) |

在「手机游戏」中，点击 Mewmino 的封面或「在线试玩」直接进入网页版，点击卡片下方的标题查看项目详情。两版都保留了原来的 `#snow-kitty` 分享链接。

视频按需加载。共生深海的 A3 展板可放大浏览或下载原始 PDF。包个饺子包含团队网站和四个交互原型入口。花灵衣橱的短录屏展示 v0.21 的配对操作，试玩链接指向公开发布版本。在线体验需要联网。

### 共生深海短片署名

- 配乐 [Heartwarming](https://www.incompetech.com/music/royalty-free/index.html?isrc=USUAN1100207)，Kevin MacLeod (incompetech.com)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。片中有剪辑、变速、循环和混音。
- 音效 [Swishes Sound Pack](https://lpc.opengameart.org/node/4693)，artisticdude，CC0。片中有变速、滤波和分层混音。
- 脑电可视化参考 Schalk, G. (2009). [EEG Motor Movement/Imagery Dataset v1.0.0](https://physionet.org/content/eegmmidb/1.0.0/)，PhysioNet，DOI 10.13026/C28G6P，ODC-By 1.0。演示使用合成波形。

## 文件

- `index.html`：新版首页与项目详情正文。
- `old-version.html`：旧版入口，使用 `legacy/` 内的样式与脚本。
- `refinement.js`：项目资料、卡片、轮播、详情展开及视频交互。
- `refinement.css`：字体、布局、悬停效果及手机适配。
- `film-frame.css`：负责「交互与叙事」和项目现场照片轮播的电影胶片外框。
- `afk-growth.css`：仅负责 AFK 卡片向右上递进、悬停展开的外框。
- `assets/`：本地字体、图片、视频、MVP 文档与图标库。
- `.nojekyll`：GitHub Pages 静态文件发布配置。

## 修改与发布

修改后先打开 `index.html` 检查。需要同步公开网站时，在此目录运行：

```powershell
git add index.html refinement.css refinement.js assets
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages 会自动更新，通常需要几分钟。保持 `assets` 的相对路径，无需配置服务器或模型密钥。

「无声的发泄」仅展示视频和介绍，不包含游玩入口。

AFK 实习详情页展示 AFK.Crush 的 TikTok 账号截图；点击图片或「查看 TikTok 作品」，在新标签页打开 https://www.tiktok.com/@afkarena.crush 。截图为 `assets/afk-crush-tiktok.webp`，保留完整画面与原始比例，支持电脑和手机查看。

首页 AFK 实习卡片默认展示原有文字，电脑悬停或键盘聚焦时以黑底渐显桌面封面；手机按住卡片时使用单独的手机封面，松手仍正常进入详情。两张图片保留完整比例，覆盖层不改变卡片尺寸，向右上展开的外框保留。图片为 `assets/afk-hover-desktop.webp` 和 `assets/afk-hover-mobile.webp`。

实习详情按「英雄概念与宣发创意」「破圈传播与商业化验证」「AIGC 管线与竞品分析」分点呈现，包含用户提供的公司与项目背景、实习职责、成果数据及工具链。顶部注明「核心素材因游戏行业保密协议无法展示」，仅展示实习概述与公开账号内容；原有占位内容已移除。

详情底部补充「欧美热点信息情报站」，说明如何将广告素材分类、欧美流行文化采集与经典角色设计参考收集沉淀为 SOP / Skill，并由 AI 批量执行。四张介绍图按项目概览、工作背景、自动化流程、成果展示的顺序纵向完整展示，点击可在新标签页查看大图；图片保留原始清晰度与比例，仅展示图文。

## AIGC 创作

主页面「AI 产品」右侧新增「AIGC 创作」筛选，选中后显示并定位到 Experience 下方的「AIGC Work」。标题大小沿用 Experience；三张作品卡片共用一个从左向右自动滚动的轮播和胶片外框，悬停暂停，离开继续，支持手动切换、键盘与触屏操作。

作品为《廉洁精神照古今》《通天傩舞：解码赣傩舞谱中的传统天文观》与「TuMate 途搭子」智能座舱 HMI 概念设计。点击卡片可播放正式视频，并阅读整理后的创作背景、叙事方法、设计重点与 AI 制作流程。AIGC 卡片与「交互与叙事」使用相同尺寸和内边距，默认显示文字，悬停或键盘聚焦时渐显视频封面，离开后恢复文字。封面为覆盖层，不改变卡片大小；胶片与自动轮播保留。卡片与播放器封面取自各自视频画面，进入详情后加载播放器，关闭详情停止播放。

「交互与叙事」采用同样的渐显动效，可用项目 hoverCover 或媒体图片设置封面。通天傩舞标签为「数字非遗·中国好创意省级三等奖」，详情页获奖情况同步补充。

三个上传的压缩视频保留原始清晰度、声音和时长，只调整容器索引以便浏览器尽快开始播放。视频为 `assets/integrity-film.mp4`（约 62 秒）、`assets/nuo-dance.mp4`（约 103 秒）、`assets/tumate.mp4`（约 83 秒），相应封面为同名 `-poster.jpg`。

途搭子详情页底部新增「项目介绍」，按原文件编号 11–17 纵向展示七张介绍图；图片占正文整行，保留完整比例和 2425 × 1364 分辨率，点击可查看大图，适配电脑和手机。优化后的文件为 `assets/tumate-intro-11.webp` 至 `assets/tumate-intro-17.webp`。

## 花山之响

详情页保留项目标题与日期，正文仅展示演示视频、相册及四张介绍图，不再显示占位说明。视频使用 `assets/huashan-demo.mp4`，暂停时显示装置实拍封面，关闭项目停止播放。

视频下方为黑底、一角圆角的相册框：作品海报排第一，随后按用户提供的顺序放四张实拍照片；手机可以横向滑动。点击图片在当前页面打开大图，支持前后按钮、键盘左右键、Esc 与关闭按钮；关闭大图后回到原来的相册位置，不新开窗口。相册下按 18、19、20、21 顺序完整展示作品介绍图，也支持页内放大。

海报已从原 PDF 转为 2263 × 3200 的 WebP 用于浏览，原 PDF 同时保留在 `assets/huashan-poster.pdf`；实拍图与介绍图均保留完整比例。更新日期：2026-11-14。

修改前版本为 `before-aigc-work-20261105`（提交 `484942c`），完整备份 `D:/WeiShuyuan-Portfolio-before-aigc-work-20261105.zip`。

接入视频前的板块版本为 `before-aigc-videos-20261105`（提交 `370f681`），完整备份 `D:/WeiShuyuan-Portfolio-before-aigc-videos-20261105.zip`。

统一卡片尺寸与封面渐显前的版本为 `before-film-card-hover-20261105`（提交 `d42a6a4`），完整备份 `D:/WeiShuyuan-Portfolio-before-film-card-hover-20261105.zip`。

## 撤销胶片外框

在 `index.html` 中移除引用 `film-frame.css` 的 `<link>`，即可恢复普通轮播，项目内容、自动滚动与悬停暂停均保留。也可以只从轮播内部的容器移除 `film-strip` 类。

本次修改前的完整版本已保存为本地 Git 标签 `before-film-frame-20261105`，便于后续对比和回退。

「视觉与影像」现在是两张静态卡片；电脑并列，手机上下排列。悬停时有轻微摇摆、错位投影与箭头转动。

## 撤销贴边胶片与 AFK 增长外框

本次调整前的版本保存在本地 Git 标签 `before-tight-film-growth-20261105`，同时已打包到 `D:/WeiShuyuan-Portfolio-before-growth-20261105.zip`。胶片去除上下白边，卡片在悬停时保持贴边；AFK 的两层外框在悬停或键盘聚焦时向右上展开。

移除 `index.html` 中 `afk-growth.css` 的引用，可以单独恢复 AFK 原外框。胶片可通过对照上述版本的 `film-frame.css` 单独恢复上下留白。

更新日期：2026-11-05。

## 黑客松海报与现场照片更新

两张卡片默认展示原有文字，鼠标悬停或键盘聚焦时渐显项目海报。首页额外增加的黑客松共同标题已撤销，项目自身的日期与获奖信息保留。KIN//X 悬停投影为灰色；「你说我猜」悬停海报以左上为原点放大，突出标题。

KIN//X 易拉宝缩小为 160px 宽，位于「MVP 说明」左侧，底部与「展开 AI 链路与产品价值」的折叠栏底部对齐，展开或调整屏幕尺寸时保持对齐；手机端上下排列。点击海报可查看原图，下方保留「创作过程」和原有七张介绍图片。

「你说我猜」视频预览展示作品海报，点击预览任意位置或播放按钮即可播放。项目海报缩为电脑端最高 620px 宽、手机端 80%（最高 300px），仍按设备切换横版或 A3 海报，放在现场照片上方。三张现场照片以 120px/秒自动横向循环（首页项目仍为 72px/秒），胶片上下边贴照片，悬停暂停、离开继续，支持手动切换、触屏与键盘操作。减少动态效果设置会停止自动播放。详情关闭后轮播会清理，重新打开恢复。

这一步修改前的版本保存在本地 Git 标签 `before-hackathon-media-20261105`（提交 `47fbaa0`），完整回退包为 `D:/WeiShuyuan-Portfolio-before-hackathon-20261105.zip`。可从该标签恢复 `index.html`、`refinement.css`、`refinement.js`，或直接解压回退包查看原版。

本次缩小海报、撤销首页强调和增加照片胶片轮播之前的版本保存在 `before-hackathon-refine-20261105`（提交 `061f065`），完整回退包为 `D:/WeiShuyuan-Portfolio-before-hackathon-refine-20261105.zip`。

本次底部对齐、灰色投影、轮播提速及视频海报调整之前的版本保存在 `before-media-layout-20261105`（提交 `5d22c8b`），完整回退包为 `D:/WeiShuyuan-Portfolio-before-media-layout-20261105.zip`。
