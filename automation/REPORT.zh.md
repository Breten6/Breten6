# Bowen Shen 作品集 · 12 月 26 日晨报

[PR #1](https://github.com/Breten6/Breten6/pull/1) 已提交审核，**未合并、未部署**。本轮从开发分支 [79f75c4](https://github.com/Breten6/Breten6/commit/79f75c4) 开始。最值得先试的是首页的 **Try the e-paper demo**。点击六次 Next second，能看到五次局部刷新后切换到一次全屏刷新。它解释了固件策略，未测量真实硬件耗时。

## 主要变化与对比

| 页面 | 变化 | 桌面端 | 手机端 |
| --- | --- | --- | --- |
| 首页 | 直达演示，保留源码入口，统一字标与图标 | [之前](evidence/night/demobefore-1440-home.png) · [之后](evidence/night/review-1440-home.png) | [之前](evidence/night/demobefore-390-home.png) · [之后](evidence/night/review-390-home.png) |
| 项目 | 领域筛选、可分享笔记、八个公开仓库的源码链接 | [之前](evidence/night/baseline-1440-projects.png) · [之后](evidence/night/review-1440-projects.png) | [之前](evidence/night/baseline-390-projects.png) · [之后](evidence/night/review-390-projects.png) |
| 生活 | 运动照片逐张加载，左右键切换，保留原始说明 | [之前](evidence/night/baseline-1440-other.png) · [之后](evidence/night/review-1440-other.png) | [之前](evidence/night/baseline-390-other.png) · [之后](evidence/night/review-390-other.png) |
| 音乐 | 保留 28 条曲目，支持搜索、键盘控制、跨页播放和失败重试 | [之前](evidence/night/baseline-1440-playlist.png) · [之后](evidence/night/review-1440-playlist.png) | [之前](evidence/night/baseline-390-playlist.png) · [之后](evidence/night/review-390-playlist.png) |

项目页采用编号列表，展开笔记时才加载大图。电子纸模型可对比[局部刷新](evidence/night/lab-3-390.png)和[全屏刷新](evidence/night/lab-6-390.png)。修正 CPU、MapReduce 的课程描述，移除缺少实测依据的并发数字。另有[横屏布局](evidence/night/size-568.png)、[键盘跳转](evidence/night/skip-390.png)、[失效链接恢复](evidence/night/lost-after-390.png)和实时减少动效支持。

## 验证结果

多伦多时间 08:47 完成最终复核，八张桌面和手机截图与上表的改版后截图逐字节一致。同一份本地生产构建的移动版 Lighthouse 结果如下。分数会随环境波动，不能直接推算线上体验。

| 页面 | 性能 | 无障碍 | SEO |
| --- | ---: | ---: | ---: |
| Home | 94 | 100 | 100 |
| Projects | 99 | 100 | 100 |
| Life | 95 | 100 | 100 |
| Playlist | 99 | 100 | 100 |

- 生产构建、五项 Jest 测试、四页共 20 组 Chrome 检查通过。尺寸为 1440×900、1280×800、768×1024、390×844、320×640。额外检查九种首页尺寸及播放器横屏。未发现页面横向溢出或意外控制台错误。
- 核对八个仓库的公开状态、版本与文件路径。新增 69 处资源引用检查，发现并修正第 17 首歌的文件名大小写。验证了本地播放和自然触发的曲终切换，未逐首完整试听。
- 清理五项未使用的依赖，干净安装从 1,391 个包降至 1,338 个。清理前后生产 JS 和 CSS 字节一致。[复现步骤](../README.md) · [测量记录](metrics.json)

## 取舍与参考

首版项目列表同时加载多张大图，性能得分 79。改为按需加载后达到 99。两次都是开发版本测试。早期播放器预览不支持分段请求，切换重复曲目会超时，已改用支持分段请求的本地服务器。无硬件音频输出时 Chrome 时钟也曾停滞，测试现使用独立的无声输出。首版图标导出出现断笔，现分尺寸渲染并检查像素。

[Brittany Chiang](https://brittanychiang.com/) 的直接导航、[Josh Comeau](https://www.joshwcomeau.com/) 的分类阅读、[Bruno Simon](https://bruno-simon.com/) 与 [Explorable Explanations](https://explorabl.es/) 的互动探索启发了项目页和模拟器。[Linear](https://linear.app/docs/search) 的搜索设计启发了独立于播放队列的筛选。[完整调研](RESEARCH.md) · [各轮变更](CHANGELOG.md)

## 限制和下一步

1. 建议先在 Safari、实体手机及屏幕阅读器中检查焦点顺序、安装图标和音频体验。320×640 下需滚动才能看到演示入口。
2. 经授权发布后再核对线上 Pages 深链接、缓存和资源路径。当前检查使用本地模拟的 Pages 回退流程。
3. CRA 存在旧浏览器数据与 Babel 依赖警告，建议单独评估构建工具迁移。

## 提交记录

[PR 全部提交（含本报告）](https://github.com/Breten6/Breten6/pull/1/commits)

<details>
<summary>展开夜间开发提交链接</summary>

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
- [a608c74](https://github.com/Breten6/Breten6/commit/a608c7463e85ede30f20a57de69e9e2f499d1201) docs: record exact asset checks and verified public source revisions
- [8b79497](https://github.com/Breten6/Breten6/commit/8b79497e2f873d008192a27f928d4143e59c4bbb) docs: consolidate the Chinese review and four-page comparisons

</details>
