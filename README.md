# Discipline · 自律与时间（Remotion 动效）

720×1280 / 30fps / 983 帧（32.77s）竖屏动态排版混合剪辑，逐帧测量自参考视频复刻。11 个场景：数据斜线巡游 → Calendar 年份翻页 → 三黑卡 → 钢笔尖点墨 → Everything Changes → Invested/Withdrawn 折线图 → 黑场剪影 → Task 清单 → 1 YEAR → 短句序列 → Share this post。

- 全部动画为帧的纯函数（`useCurrentFrame` + `interpolate` + `spring`），无 CSS animation / 定时器 / Date.now，渲染确定性。
- 文案集中在 `src/Scenes.tsx` 顶部 `CONTENT`；配色/分场边界在 `src/theme.ts`。动效骨架（时序、相机漂移、翻页节奏）为逐帧测量值，换内容时不要改。
- 字体：Inter（SIL OFL woff2，`delayRender` 守首帧）+ 系统衬线 Georgia/Times。
- 成片静音。

## 使用

```bash
npm ci
npm run studio                        # 预览
npm run render                        # → out/DisciplineKinetic.mp4
npm run still -- --frame=220          # 抽帧
npm run typecheck
```

Remotion 许可：个人与 ≤3 人公司免费商用（https://remotion.dev/license）。
