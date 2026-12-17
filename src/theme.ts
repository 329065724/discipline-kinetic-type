// Discipline · 自律与时间 —— 全局常量、配色与缓动（v30 逐帧重测版）
// 所有数值逐帧测量自参考视频（720x1280 / 30fps / 983 帧）

export const W = 720;
export const H = 1280;
export const FPS = 30;
export const FRAMES = 983;

export const C = {
	// 背景：左上亮白 → 右下深蓝 对角渐变（四角实测）
	bgTL: '#F2F5FB',
	bgTR: '#AABEED',
	bgBL: '#8DA8E9',
	bgBR: '#6C8BE7',
	ink: '#1E2D52', // 深蓝文字（S10 等）
	titleInk: '#20304F', // S1 标题
	shareInk: '#1B3868', // Share（实测深蓝）
	navy: '#1B2A4A', // 日历 Calendar / 图表标签
	yearInk: '#3E5998', // 1 YEAR 钢蓝（实测 62,89,152）
	white: '#FFFFFF',
	// 黑卡
	cardBlack: '#020408',
	cardGlow: '#4653DC',
	// 钢笔 / 星球
	penDark: '#0B1A3C',
	penMid: '#24418C',
	penHi: '#4E79DC',
	penHi2: '#8FB0F4',
	domeTop: '#1E3178',
	domeMid: '#101B4A',
	domeDeep: '#060B22',
	// 黑场
	blackStage: '#020712',
	// 日历
	calBody: '#0A1024',
	calHeader: '#F4F7FD',
	// 任务面板
	checkBlue: '#2B49C8',
};

export const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
export const SERIF = 'Georgia, "Times New Roman", serif';
export const IMPACT = 'Impact, "Haettenschweiler", "Arial Narrow Bold", sans-serif';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// 分段线性关键帧：stops = [[frame, value], ...]（支持多列）
export const kf = (f: number, stops: Array<[number, number]>): number => {
	if (f <= stops[0][0]) return stops[0][1];
	for (let i = 0; i < stops.length - 1; i++) {
		const a = stops[i];
		const b = stops[i + 1];
		if (f <= b[0]) return a[1] + ((b[1] - a[1]) * (f - a[0])) / (b[0] - a[0]);
	}
	return stops[stops.length - 1][1];
};

// 分场边界（全局帧）
export const SC = {
	s1: [0, 151], // 球+斜线+标题+波浪+40.256 → Casual Trying / 35%
	s2: [150, 253], // 日历 2018→2023 翻页，f226-240 折叠，f253 消失
	s3: [252, 371], // 三黑卡入场 + 旋转放大，f364-371 斜纹擦除到 S4
	s4: [364, 540], // 星球穹顶 + 钢笔下探 + 黑珠变珍珠
	s5: [484, 540], // Everything Changes
	s6: [528, 635], // 上升折线图 + Invested / Withdrawn，f629-635 斜纹擦除
	s7: [629, 708], // 黑场玻璃人头像，f700-708 斜纹擦除到 S8
	s8: [700, 756], // 倾斜玻璃任务清单（斜体 Task 1-4 + 复选勾），f750-755 溶解
	s9: [748, 792], // 1 YEAR + 玻璃小人书桌，f787 左滑淡出
	s10: [788, 891], // 逐词：can rewrite / your / entire / future / in this game
	s11: [887, FRAMES], // Share this post + 幽灵
};