# 作品集夜间开发记录

截至多伦多时间 12 月 26 日 07:21，已把十六项改进推送到 [PR #1](https://github.com/Breten6/Breten6/pull/1)，尚未合并或发布。以下对比以 PR 原有版本 79f75c4 为起点。

## 可以直接体验的改动

- **资源检查** 第 17 首歌的文件名大小写有误，已修复。新增测试覆盖 69 处资源引用，并在五种屏幕尺寸下验证[本地播放](evidence/night/local-track-390.png)。八个公开项目的引用版本和源码路径均已核对。

- **开发与验证** [README](../README.md) 新增本地启动方式。运行 `bash automation/verify.sh all` 可在一次构建后审查四个页面。更新前后 20 张页面截图逐字节一致。

- **动效与横屏** 开启减少动态效果后，姓名动画立即停止。额外检查九种屏幕尺寸，横屏下项目与邮件入口可直接看到。对比 568×320 [之前](evidence/night/motion-before-568.png)和[之后](evidence/night/size-568.png)。

- **首页直达演示** 点击 Try the e-paper demo 即可操作电子纸模型。按浏览器后退，焦点回到原入口。保留 GitHub 源码链接。见[之前](evidence/night/demobefore-390-home.png)与[之后](evidence/night/demoafter-390-home.png)。

- **失效链接** 原本空白的页面提供了返回主页或项目列表的入口，已验证浏览器后退以及跳转后的索引设置。见[之前](evidence/night/lost-before-390.png)与[之后](evidence/night/lost-after-390.png)。

- **工程维护** 移除五项未使用的依赖，干净安装的包数从 1,391 降至 1,338。构建后的 JS 和 CSS 文件字节完全一致。修正失效的旧选择器，在五种尺寸下共检查 190 个页面元素。

- **网站标识** 点击页眉姓名可回到首页。浏览器和主屏幕图标统一为[原创字母标识](../public/bowen-192.png)。首版图标渲染断笔，已分尺寸生成并检查。

- **音频重试** 播放失败后可重新加载。横屏播放器从三行压缩到两行，见[之前](evidence/night/recovery-before-640.png)与[之后](evidence/night/recovery-after-640.png)。

- **播放焦点** 切歌后可连续使用键盘控制，关闭播放器时焦点返回当前曲目、搜索框或正文。对比手机端[修复前](evidence/night/transport-before-390.png)与[修复后](evidence/night/transport-after-390.png)。

- **项目分享** 展开工程笔记，点击 Share link 即可选中单个项目的网址。浏览器前进和后退可还原筛选条件。查看[桌面](evidence/night/share-1440.png)和[手机](evidence/night/share-390.png)截图。

- **键盘导航** 首次按 Tab 即可跳至正文。切换页面后自动更新标题和焦点。对比[桌面端](evidence/night/skip-1440.png)与[手机端](evidence/night/skip-390.png)。

- **Playlist** 按曲名或歌手查找歌曲。保留全部 28 条记录，重复曲目可独立选择。播放时可跨页面浏览。

- **Projects** 按嵌入式、系统和应用筛选八个项目。每条工程笔记都能打开对应版本的源码。纠正了 CPU 和 MapReduce 的课程描述，去掉了缺少实测依据的服务器并发数字。
- **DesktopScreen** 展开第一条工程笔记，点击 Next second。虚线框标出更新区域，每五次局部刷新后出现一次全屏刷新。模型展示固件逻辑，未实测硬件耗时。
- **Life** 用左右键或按钮切换三张运动照片，保留原始说明。只在切换时加载下一张照片。

| 页面 | 桌面端 | 手机端 |
| --- | --- | --- |
| Projects | [之前](evidence/night/baseline-1440-projects.png) · [之后](evidence/night/after-1440-projects.png) | [之前](evidence/night/baseline-390-projects.png) · [之后](evidence/night/after-390-projects.png) |
| 电子纸 | [局部](evidence/night/lab-3-1440.png) · [全屏](evidence/night/lab-6-1440.png) | [局部](evidence/night/lab-3-390.png) · [全屏](evidence/night/lab-6-390.png) |
| Life | [之前](evidence/night/baseline-1440-other.png) · [之后](evidence/night/after-1440-other.png) | [之前](evidence/night/baseline-390-other.png) · [之后](evidence/night/after-390-other.png) |

| Playlist | [之前](evidence/night/baseline-1440-playlist.png) · [之后](evidence/night/playing-1440.png) | [之前](evidence/night/baseline-390-playlist.png) · [之后](evidence/night/playing-320.png) |

## 验证与取舍

生产构建和五项自动化测试通过。Chrome 在五种尺寸上检查了四个页面，未发现横向溢出或控制台错误。移动版 Lighthouse 本地测得 Home 94/100/100、Projects 99/100/100、Life 95/100/100、Playlist 99/100/100，依次为性能、无障碍和搜索优化。首版项目列表同时加载多张大图，性能只有 79 分。改为展开笔记时加载后达到 99 分。这个比较针对两个开发版本，线上站点未变。

[调研笔记](RESEARCH.md) 记录了 Brittany Chiang 的直接导航、Josh Comeau 的分类阅读、Bruno Simon 的交互探索和 Explorable Explanations 的动手学习思路。保留了文字入口，没有引入三维渲染依赖。

## 已知限制与下一步

尚未做真机测试。播放器切换同名歌曲时曾在 Python 预览服务器上超时。改用支持分段请求的服务器后，键盘播放、暂停、快进、模式切换和跨页面播放通过。尚未逐首试听或等待整曲自然结束。首次设计的跳转链接遮住姓名，已调整位置。15 项本地深链接检查通过，查询参数和锚点均保留。五组分享和历史导航检查通过。已跳至第二首歌结束前，验证浏览器自动切到下一首并保持键盘焦点。六种尺寸均通过模拟加载失败及重试检查。测试环境曾出现播放时钟停滞，串行运行无效，改用无硬件音频输出的 Chrome 后恢复。未测试扬声器音质。首版精确匹配遗漏了末尾带斜杠的地址，统一路径后通过检查。在 320×640 屏幕上需要滚动至演示入口。下一步核对交付记录，建议后续补充 Safari 与真机体验验证。

## 提交记录

- [1f5ed12](https://github.com/Breten6/Breten6/commit/1f5ed123e02397eaa319b11dd8db445d2234a29e) feat: explore eight verified engineering projects by domain and source
- [5e91968](https://github.com/Breten6/Breten6/commit/5e91968475fee5ee28718b6cce3fcb33a52a12ca) docs: record project sources, performance experiment and overnight checkpoint
- [f063fc3](https://github.com/Breten6/Breten6/commit/f063fc30c2e92a7ca261ac1d3b6067ae85e6ae88) feat: let visitors step through DesktopScreen e-paper refresh cycles
- [7aad5b0](https://github.com/Breten6/Breten6/commit/7aad5b02de15eb0bb05fd977c3b5054b6ab4eba9) docs: capture refresh cycle checks and visual comparisons
- [d320db6](https://github.com/Breten6/Breten6/commit/d320db6d113b8442cf3641571d4f3dedc6f857af) feat: present sports milestones in a keyboard-controlled Life gallery
- [189a90a](https://github.com/Breten6/Breten6/commit/189a90a1bb9fb5464544ac6db87941cd3067b78a) docs: save Life gallery review and remaining accessibility work
- [820bbec](https://github.com/Breten6/Breten6/commit/820bbec423b7b2537d3736a6594e2c67c3992e27) test: automate production checks and enforce mobile Lighthouse thresholds
- [607497b](https://github.com/Breten6/Breten6/commit/607497bb878e44d676f37d6ca8c0b4c6a137c26f) docs: checkpoint browser results and Chinese overnight report
- [53e7df5](https://github.com/Breten6/Breten6/commit/53e7df539f16242612249936ca3d23dfa8aae9bd) test: serve local media with byte ranges during browser checks
- [df54e2b](https://github.com/Breten6/Breten6/commit/df54e2b9f91d3bde6446922052f49c808653cbae) feat: search the playlist and control playback with keyboard and touch
- [ec54111](https://github.com/Breten6/Breten6/commit/ec54111cf03194d9d4fbc7af5319fecdd4ec6765) docs: record playlist checks, performance and recovery steps
- [7ae3c7d](https://github.com/Breten6/Breten6/commit/7ae3c7d14f918ab14ada157aace676c1a3a1389e) feat: add skip navigation, route titles and predictable keyboard focus
- [ec66f6e](https://github.com/Breten6/Breten6/commit/ec66f6e23f1df8de6cfad81748c6f3985e6de4a6) test: check Pages fallback links at all five viewport sizes
- [f7cb228](https://github.com/Breten6/Breten6/commit/f7cb2280d0f75492cf1bc7bdce5604a00c0dcff0) docs: record keyboard and Pages navigation evidence
- [738bc47](https://github.com/Breten6/Breten6/commit/738bc47aa27e4d67bac33c9231f8d1a32b9d8031) feat: share individual project notes and navigate filters with browser history
- [5cd4708](https://github.com/Breten6/Breten6/commit/5cd4708d6d63bef03ea12a446399d7c81eda1acf) docs: checkpoint project sharing and history checks
- [1ab42cc](https://github.com/Breten6/Breten6/commit/1ab42ccc99d518cb964aef0f671e6878c2b3f8da) test: wait for selected filter when adjacent groups have equal counts
- [46a2d42](https://github.com/Breten6/Breten6/commit/46a2d4291a10383c103e442516a246640b27daf3) fix: preserve keyboard focus across track changes and player dismissal
- [7cd1493](https://github.com/Breten6/Breten6/commit/7cd14930dd04ab59671e799f325d3ba232035e50) docs: record keyboard playback transitions and focus evidence
- [bb91225](https://github.com/Breten6/Breten6/commit/bb912256d7e036efd81304416f349645edfe0653) fix: reload failed media on retry and compact the landscape player
- [c7e1655](https://github.com/Breten6/Breten6/commit/c7e165595a3f1a8aa4adc480b05c65056d980894) docs: capture playback recovery and landscape evidence
- [be7424c](https://github.com/Breten6/Breten6/commit/be7424c0c4eb75ec1a8c8ca6a5b11f618f811dbe) feat: unify portfolio icons and link the wordmark to Home
- [8c7c7f2](https://github.com/Breten6/Breten6/commit/8c7c7f233ce160d7ad437184e3eb9c6d84e07dd5) docs: save icon rendering checks and header comparisons
- [f1467c1](https://github.com/Breten6/Breten6/commit/f1467c1cf6d8dcb28587fb69b8a87f2c17f622d4) chore: remove five unused dependencies and retired portfolio components
- [9f8328d](https://github.com/Breten6/Breten6/commit/9f8328d406900ae4bf8ba390088aee0c257d906c) test: require current page elements in clipping checks
- [a78a602](https://github.com/Breten6/Breten6/commit/a78a6024aa318e13c89f4182d62a9d58150582c0) docs: record clean-install results and visual comparison
- [b3476d8](https://github.com/Breten6/Breten6/commit/b3476d8f58772df417c536f3d64a6a1e2c67308b) fix: recover stale portfolio links and normalize active navigation
- [8553ad7](https://github.com/Breten6/Breten6/commit/8553ad7fd6f71e8aad99a0be228c179e433c9986) docs: save missing-page verification and recovery evidence
- [be92d6a](https://github.com/Breten6/Breten6/commit/be92d6a0e34b73f8b178dce40a7cc479b8a01369) feat: open the interactive e-paper demo directly from Home
- [ee73609](https://github.com/Breten6/Breten6/commit/ee7360904eff12974feb2176aa2a6dc5c52bf6ba) docs: record direct demo navigation and mobile comparisons
- [4a52afd](https://github.com/Breten6/Breten6/commit/4a52afd1ec14c445e8ae8276ff14bda2b9a802d7) fix: stop the wordmark scramble when reduced motion is enabled
- [ca5734d](https://github.com/Breten6/Breten6/commit/ca5734d8e778d05cecce6c21b28d9060f6ba1c5a) fix: keep work and email visible on short landscape screens
- [5046387](https://github.com/Breten6/Breten6/commit/504638730899c1a0e3cd5b9cea835ca6d6501e57) docs: record live motion and landscape viewport checks
- [030018f](https://github.com/Breten6/Breten6/commit/030018f4753a0ce187f13d7b63598fd8dba4b0f6) test: audit four Lighthouse routes in a single production build
- [ffcacb9](https://github.com/Breten6/Breten6/commit/ffcacb95c310d052bb43741385dbd0d1cfc22956) docs: explain the firmware demo, local preview and repeatable checks
- [501b51d](https://github.com/Breten6/Breten6/commit/501b51d616196f24ede4411a9a8f2eea01473752) docs: checkpoint the clean four-route release audit
- [3693529](https://github.com/Breten6/Breten6/commit/36935295b7878f2cc089f7035af80385d68f228e) fix: match track 17 to the Pages filename and verify public asset paths
