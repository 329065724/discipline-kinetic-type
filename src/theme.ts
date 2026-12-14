// Discipline · 自律与时间 —— 全局常量、配色与缓动
// 所有数值逐帧测量自参考视频（720x1280 / 30fps / 983 帧）

export const W = 720;
export const H = 1280;
export const FPS = 30;
export const FRAMES = 983;

export const C = {
	bgTop: '#CFDCF4',
	bgMid: '#B0C3EE',
	bgBottom: '#6E8FE8',
	halo: 'rgba(246,250,255,0.95)',
	ink: '#1F2F5E', // 深蓝线条
	navy: '#16294F', // 图表/小字标签
	shareInk: '#16335F', // Share 大字
	yearInk: '#35507E', // 1 YEAR 钢蓝
	white: '#FFFFFF',
	// 黑卡右侧蓝紫渐变光
	cardGlow: '#4A4FB0',
	// 球体/钢笔
	domeEdge: 'rgba(90,130,220,0.38)',
	penDark: '#0A1738',
	penMid: '#24418C',
	penHi: '#5B82E0',
	penHi2: '#9DB8EC',
	penMid2: '#2A4C9C',
	// 黑场
	blackStage: '#050B18',
	// 日历
	pageBack: '#C7D6EE',
	pageBack2: '#E2EAF6',
	ringGray: '#3A4048',
	// 任务面板
	checkBlue: '#2F62C0',
	// 幽灵
	ghostBody: 'rgba(170,205,242,0.5)',
	bubbleEdge: '#5B7FB6',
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

// 分场边界（全局帧，实测：拼图每8帧 + 网格帧交叉验证）
export const SC = {
	s1: [0, 152], // 斜线+波线+大数字，相机推近左移
	s2: [146, 258], // 日历翻页 2018→2024，f228-238 折叠成深色帐篷，f256 前退场
	s3: [240, 376], // 三黑卡右滑入（242/246/250，12 帧完成），f290-368 相机推近
	s4: [364, 540], // 星球+钢笔下探+黑珠变白珠（364-370 与 S3 交叉溶解）
	s5: [484, 538], // Everything Changes（叠在 S4 上）
	s6: [529, 642], // 阶梯折线图表，f628 对角条带擦拭转场
	s7: [628, 708], // 黑场玻璃剪影
	s8: [701, 762], // 倾斜玻璃任务清单（WipeIn 701 起 7 帧对角擦入）
	s9: [746, 794], // 1 YEAR + 地板拱罩
	s10: [790, 890], // 居中小字四句
	s11: [886, FRAMES], // Share this post + 幽灵
};
