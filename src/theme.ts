// Discipline · 自律与时间 —— 全局常量、配色与缓动
// 所有数值逐帧测量自参考视频（720x1280 / 30fps / 983 帧）

export const W = 720;
export const H = 1280;
export const FPS = 30;
export const FRAMES = 983;

export const C = {
	bgTop: '#BDCCF2',
	bgMid: '#A9BDEE',
	bgBottom: '#6889E6',
	halo: 'rgba(247,250,255,0.92)',
	ink: '#1F2F5E', // 深蓝线条/文字
	inkSoft: '#2A4E8C',
	shareInk: '#1A3670',
	yearInk: '#274B8F',
	smallInk: '#16294F',
	black: '#000109', // 黑卡
	dome: '#020821', // 球体
	domeLite: '#071138',
	blackStage: '#020712', // 黑场
	white: '#FFFFFF',
	pageBack: '#C9D8F0',
	pageBack2: '#E4ECF9',
};

export const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
export const SERIF = 'Georgia, "Times New Roman", serif';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const hash = (n: number) => {
	const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return s - Math.floor(s);
};

// 分场边界（全局帧）
export const SC = {
	s1: [0, 178],
	s2: [165, 300],
	s3: [270, 392],
	s4: [378, 592],
	s5: [562, 602],
	s6: [588, 662],
	s7: [660, 706],
	s8: [704, 764],
	s9: [762, 795],
	s10: [792, 884],
	s11: [880, FRAMES],
};
