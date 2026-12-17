import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, H, SANS, W, clamp01, easeOut, kf, lerp, ramp} from './theme';

// ============================================================
// 基础工具：多边形半平面裁剪（用于斜纹擦除转场）
// ============================================================
export type Pt = [number, number];

const clipPoly = (poly: Pt[], nx: number, ny: number, c: number, ge: boolean): Pt[] => {
	const inside = (p: Pt) => (ge ? p[0] * nx + p[1] * ny >= c : p[0] * nx + p[1] * ny <= c);
	const out: Pt[] = [];
	for (let i = 0; i < poly.length; i++) {
		const p = poly[i];
		const q = poly[(i + 1) % poly.length];
		const pi = inside(p);
		const qi = inside(q);
		if (pi) out.push(p);
		if (pi !== qi) {
			const dp = p[0] * nx + p[1] * ny - c;
			const dq = q[0] * nx + q[1] * ny - c;
			const t = dp / (dp - dq);
			out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
		}
	}
	return out;
};

const polyStr = (poly: Pt[]) => poly.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

const RECT: Pt[] = [
	[0, 0],
	[W, 0],
	[W, H],
	[0, H],
];

// ============================================================
// 全局背景：左上亮白 → 右下深蓝 对角渐变 + 顶部漂移柔光晕（v30.2：采样自参考多帧）
// 基准常量（实测）：R(700,300)=#8DA8E9  B(360,1250)=#6284E3  BL(20,1250)=#8EA9EA  BR(700,1250)=#7390E8
// ============================================================
export const Background: React.FC<{f: number}> = ({f}) => {
	// 光晕中心 x 关键帧（v30.3：逐帧高斯模糊后取白度峰值实测，每 10–20 帧一个采样）
	const cx = kf(f, [
		[0, 133],
		[20, 160],
		[40, 168],
		[60, 187],
		[80, 240],
		[100, 262],
		[120, 252],
		[140, 228],
		[160, 205],
		[180, 185],
		[200, 165],
		[220, 145],
		[240, 120],
		[260, 95],
		[280, 80],
		[300, 74],
		[320, 76],
		[350, 78],
		[364, 78],
		[380, 74],
		[400, 79],
		[420, 84],
		[460, 85],
		[500, 85],
		[514, 85],
		[526, 84],
		[530, 100],
		[534, 220],
		[540, 244],
		[548, 244],
		[560, 240],
		[570, 235],
		[580, 223],
		[590, 213],
		[600, 202],
		[610, 190],
		[620, 177],
		[628, 168],
		[706, 85],
		[710, 82],
		[720, 78],
		[730, 77],
		[740, 75],
		[756, 74],
		[770, 76],
		[780, 73],
		[790, 75],
		[800, 75],
		[810, 76],
		[820, 81],
		[832, 88],
		[840, 95],
		[850, 105],
		[860, 116],
		[870, 129],
		[880, 140],
		[886, 146],
		[890, 150],
		[900, 161],
		[910, 172],
		[920, 184],
		[930, 197],
		[940, 208],
		[950, 219],
		[960, 229],
		[970, 237],
		[980, 243],
		[983, 245],
	]);
	const cy = kf(f, [
		[0, 250],
		[20, 200],
		[40, 200],
		[60, 210],
		[80, 240],
		[100, 250],
		[120, 235],
		[140, 205],
		[160, 185],
		[180, 170],
		[200, 150],
		[220, 135],
		[240, 125],
		[260, 120],
		[280, 121],
		[300, 133],
		[320, 156],
		[340, 174],
		[360, 188],
		[364, 190],
		[380, 235],
		[400, 260],
		[420, 284],
		[440, 286],
		[460, 265],
		[480, 254],
		[500, 234],
		[514, 222],
		[526, 208],
		[530, 180],
		[534, 156],
		[540, 129],
		[548, 121],
		[556, 110],
		[570, 100],
		[580, 102],
		[590, 102],
		[600, 105],
		[610, 110],
		[620, 113],
		[628, 119],
		[706, 215],
		[710, 210],
		[720, 223],
		[730, 237],
		[740, 247],
		[750, 247],
		[756, 254],
		[760, 258],
		[770, 260],
		[780, 259],
		[790, 245],
		[800, 247],
		[810, 239],
		[820, 227],
		[832, 213],
		[840, 204],
		[850, 192],
		[860, 179],
		[870, 171],
		[880, 157],
		[886, 148],
		[890, 140],
		[900, 133],
		[910, 121],
		[920, 112],
		[930, 109],
		[940, 103],
		[950, 101],
		[960, 100],
		[970, 103],
		[980, 104],
		[983, 105],
	]);
	return (
		<AbsoluteFill
			style={{
				background:
					'linear-gradient(133deg, #EEF3FA 0%, #DFE8F8 20%, #CBDAF4 30%, #A6BCEC 38%, #8DA8E9 58%, #7B97E9 80%, #6A87E5 100%)',
			}}
		>
			{/* 右侧中部加深：实测右中恒 (109,143,229) */}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(900px 1200px at 760px 820px, rgba(96,128,224,0.66) 0%, rgba(100,132,228,0.52) 22%, rgba(112,142,230,0.24) 48%, rgba(120,150,232,0) 70%)',
				}}
			/>
			{/* 顶部漂移白光晕：大面积柔和衰减（无硬边） */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(600px 470px at ${cx.toFixed(0)}px ${cy.toFixed(0)}px, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.86) 18%, rgba(255,255,255,0.58) 36%, rgba(255,255,255,0.24) 56%, rgba(255,255,255,0) 78%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

// ============================================================
// 斜纹擦除转场（v30.4 逐帧实测）：半平面推进 + 前缘多条平行斜带（位于旧场景一侧）
//  n 指向「被揭示的一侧」；d 随帧递减；bands 从紧贴边界的一条向外排列，rgb+alpha 直接叠加在旧场景上
// ============================================================
export type WipeBand = {rgb: [number, number, number]; a: number};

export const SlatWipe: React.FC<{
	f: number;
	start: number;
	dKeys: Array<[number, number]>;
	n: [number, number];
	bands: WipeBand[];
	bandW?: number;
	children?: React.ReactNode;
}> = ({f, start, dKeys, n, bands, bandW = 30, children}) => {
	if (f < start || !children) return null;
	const len = Math.hypot(n[0], n[1]);
	const nx = n[0] / len;
	const ny = n[1] / len;
	const d = kf(f, dKeys);
	const endF = dKeys[dKeys.length - 1][0];
	if (d <= -40 || f > endF) return <AbsoluteFill>{children}</AbsoluteFill>;
	const revealed = clipPoly(RECT, nx, ny, d, true);
	const strips: Pt[][] = [];
	for (let i = 0; i < bands.length; i++) {
		const hi = d - i * bandW;
		const lo = d - (i + 1) * bandW;
		const s = clipPoly(clipPoly(RECT, nx, ny, hi, false), nx, ny, lo, true);
		if (s.length >= 3) strips.push(s);
	}
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{revealed.length >= 3 ? (
				<AbsoluteFill
					style={{
						clipPath: `polygon(${revealed.map((q) => `${q[0].toFixed(1)}px ${q[1].toFixed(1)}px`).join(', ')})`,
					}}
				>
					{children}
				</AbsoluteFill>
			) : null}
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				{strips.map((s, i) => {
					const b = bands[i];
					return <polygon key={i} points={polyStr(s)} fill={`rgba(${b.rgb[0]},${b.rgb[1]},${b.rgb[2]},${b.a})`} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ============================================================
// S1 · f 0–151：标题 + 球&斜线 + 波浪线 + 40.256 + Casual Trying + 35%
// ============================================================
export const S1: React.FC<{f: number}> = ({f}) => {
	if (f > 151) return null;

	// —— 标题 Extreme discipline：f24 实测中心 (349,427) fs46 rot-4.5°；f75 (296,221) fs62 rot+5.8°；
	//    f100 仅剩 "discipline" 在左上：全词中心约 (28,215)，fs≈65.4，带运动模糊
	const tCx = kf(f, [
		[0, 253.5],
		[24, 349],
		[75, 296],
		[100, 28],
		[112, -70],
	]);
	const tCy = kf(f, [
		[0, 572],
		[24, 427],
		[75, 221],
		[100, 215],
		[112, 225],
	]);
	const tFs = kf(f, [
		[0, 40.5],
		[24, 46.2],
		[75, 62],
		[100, 65.4],
		[112, 68],
	]);
	const tRot = kf(f, [
		[0, -4.8],
		[24, -4.5],
		[75, 5.8],
		[100, 6.6],
		[112, 7],
	]);
	const tBlur = kf(f, [
		[70, 0],
		[100, 2.0],
		[112, 3.2],
	]);
	const tOp = 1 - ramp(f, 104, 113);

	// —— 球与斜线（f0–f100）：球径实测偏大（f24 直径≈42）
	const ballX = kf(f, [
		[0, 218],
		[10, 240],
		[24, 310],
		[30, 346],
		[45, 345],
		[60, 328],
		[72, 277],
		[84, 180],
		[90, 100],
		[96, 21],
		[100, -40],
	]);
	const ballY = kf(f, [
		[0, 664],
		[10, 602],
		[24, 522],
		[30, 492],
		[45, 452],
		[60, 410],
		[72, 358],
		[84, 330],
		[90, 323],
		[96, 320],
		[100, 296],
	]);
	const ballD = kf(f, [
		[0, 40],
		[24, 42],
		[60, 54],
		[90, 68],
		[100, 74],
	]);
	const lineAng = kf(f, [
		[0, 132],
		[24, 135],
		[60, 150],
		[100, 162],
	]);
	const lineLen = 1000;
	const la = (lineAng * Math.PI) / 180;
	const lineX2 = ballX + Math.cos(la) * lineLen;
	const lineY2 = ballY + Math.sin(la) * lineLen;

	// —— 波浪线（实测：f24 基线 722、f100 基线 632；波长 250、振幅 30；波峰随参考缓慢左移）
	const waveBase = kf(f, [
		[0, 735],
		[24, 722],
		[60, 678],
		[100, 632],
		[130, 640],
		[151, 652],
	]);
	const waveShift = kf(f, [
		[0, 145],
		[24, 140],
		[100, 130],
		[130, 90],
		[151, 65],
	]);
	const wavePts: string[] = [];
	for (let x = 0; x <= W; x += 5) {
		const y = waveBase + 30 * Math.sin((2 * Math.PI * (x - waveShift)) / 250);
		wavePts.push(`${x},${y.toFixed(1)}`);
	}

	// —— Casual Trying：f100 中心约 (375, 555)，fs≈44；尾段轻微运动模糊
	const ctX = kf(f, [
		[66, 740],
		[100, 375],
		[130, 105],
		[150, -120],
	]);
	const ctY = kf(f, [
		[66, 532],
		[100, 551],
		[130, 573],
		[150, 593],
	]);
	const ctBlur = kf(f, [
		[100, 0],
		[122, 1.4],
		[140, 2.2],
	]);
	const ctOp = ramp(f, 66, 74) * (1 - ramp(f, 140, 150));

	// —— 40.256 / Expectation（f0–95）：f24 实测 (85..465, 1085..1192)
	const nX = kf(f, [
		[0, 108],
		[20, 88],
		[24, 85],
		[40, 44],
		[60, 0],
		[80, -50],
		[95, -90],
	]);
	const nY = kf(f, [
		[0, 1094],
		[20, 1090],
		[24, 1085],
		[40, 1149],
		[60, 1191],
		[80, 1216],
		[95, 1230],
	]);
	const nOp = (1 - ramp(f, 62, 94)) * ramp(f, 0, 2);

	// —— 35%（f106–148）：自右下向左漂移淡出
	const pX = kf(f, [
		[106, 560],
		[130, 435],
		[148, 398],
	]);
	const pY = kf(f, [
		[106, 1082],
		[130, 1098],
		[148, 1120],
	]);
	const pOp = ramp(f, 104, 116) * (1 - ramp(f, 132, 148)) * 0.6;

	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{/* 球 + 斜线 */}
			{f < 101 && (
				<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
					<defs>
						<radialGradient id="s1ball" cx="0.64" cy="0.40" r="0.85">
							<stop offset="0%" stopColor="#4E72CE" />
							<stop offset="12%" stopColor="#24407F" />
							<stop offset="40%" stopColor="#12234F" />
							<stop offset="100%" stopColor="#081530" />
						</radialGradient>
					</defs>
					<line x1={ballX} y1={ballY} x2={lineX2} y2={lineY2} stroke="#1E3266" strokeWidth={7} strokeLinecap="round" />
					<circle cx={ballX} cy={ballY} r={ballD / 2} fill="url(#s1ball)" />
				</svg>
			)}

			{/* 标题 */}
			{tOp > 0.01 && (
				<div
					style={{
						position: 'absolute',
						left: tCx,
						top: tCy,
						transform: `translate(-50%, -50%) rotate(${tRot}deg)`,
						fontFamily: SANS,
						fontWeight: 700,
						fontSize: tFs,
						letterSpacing: '-0.02em',
						color: C.titleInk,
						whiteSpace: 'nowrap',
						opacity: tOp,
						filter: tBlur > 0.05 ? `blur(${tBlur.toFixed(2)}px)` : undefined,
					}}
				>
					Extreme discipline
				</div>
			)}

			{/* 波浪线 */}
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				<polyline
					points={wavePts.join(' ')}
					fill="none"
					stroke="rgba(255,255,255,0.96)"
					strokeWidth={4}
					strokeLinejoin="round"
					strokeLinecap="round"
					style={{filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.7))'}}
				/>
			</svg>

			{/* Casual Trying */}
			{ctOp > 0.01 && (
				<div
					style={{
						position: 'absolute',
						left: ctX,
						top: ctY,
						transform: 'rotate(5.5deg)',
						fontFamily: SANS,
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: '-0.01em',
						color: '#FFFFFF',
						whiteSpace: 'nowrap',
						opacity: ctOp,
						filter: ctBlur > 0.05 ? `blur(${ctBlur.toFixed(2)}px)` : undefined,
						textShadow: '0 1px 10px rgba(120,150,220,0.55)',
					}}
				>
					Casual Trying
				</div>
			)}

			{/* 40.256 + Expectation */}
			{nOp > 0.01 && (
				<>
					<div
						style={{
							position: 'absolute',
							left: nX,
							top: nY - 26,
							fontFamily: SANS,
							fontWeight: 500,
							fontSize: 112,
							letterSpacing: '-0.02em',
							color: 'rgba(255,255,255,0.58)',
							whiteSpace: 'nowrap',
							opacity: nOp,
						}}
					>
						40.256
					</div>
					<div
						style={{
							position: 'absolute',
							left: nX + 2,
							top: nY + 135,
							fontFamily: SANS,
							fontWeight: 400,
							fontSize: 35,
							color: 'rgba(255,255,255,0.52)',
							whiteSpace: 'nowrap',
							opacity: nOp,
						}}
					>
						Expectation
					</div>
				</>
			)}

			{/* 35% */}
			{pOp > 0.01 && (
				<div
					style={{
						position: 'absolute',
						left: pX,
						top: pY,
						fontFamily: SANS,
						fontWeight: 500,
						fontSize: 64,
						color: 'rgba(255,255,255,0.85)',
						whiteSpace: 'nowrap',
						opacity: pOp,
						filter: 'blur(2px)',
					}}
				>
					35%
				</div>
			)}
		</AbsoluteFill>
	);
};

// ============================================================
// S2 · f 150–253：日历 2018→2024 翻页（实测换年帧 T=[157.5,170,181,193,204,215]）
//   每轮：T+1..T+7 header 撕纸卷起 → T+7..T+16 整页飞向右上 → 新一年露出；
//   f227–232 折叠成开合折页件，停留至 f253。
// ============================================================
const CAL_W = 380;
const CAL_H = 372;
const CAL_HDR = 74;
const FLIPS = [157.5, 170, 181, 193, 204, 215];

// 飞页轨迹（u = f - T，实测 f164/166/168/170/172 位置；旋转为顺时针 +）
const FLY_U = [6.5, 7.5, 8.5, 9.5, 10.5, 12.5, 14.5, 15.8];
const FLY_X = [235, 262, 264, 278, 292, 230, 205, 170];
const FLY_Y = [470, 400, 330, 270, 238, 238, 255, 190];
const FLY_R = [4, 5, 8, 12, 12, 13, 13, 14];
const FLY_S = [0.86, 0.9, 0.95, 1.1, 1.22, 1.2, 1.15, 1.1];
const FLY_B = [8, 10, 9, 3, 1.2, 0.4, 0.3, 2];

export const S2: React.FC<{f: number}> = ({f}) => {
	if (f < 148 || f > 253) return null;

	// 卡片相机（按暗部 bbox 中心实测：f154 (395,638) → f204 (288,655) → f222 (309,652) → f240 (313,653)）
	const cx = kf(f, [
		[150, 410],
		[154, 400],
		[156, 392],
		[162, 372],
		[170, 352],
		[174, 334],
		[186, 310],
		[196, 298],
		[204, 289],
		[214, 296],
		[222, 308],
		[228, 312],
		[240, 313],
		[252, 313],
	]);
	const cy = kf(f, [
		[150, 640],
		[156, 638],
		[170, 660],
		[186, 666],
		[204, 656],
		[222, 652],
		[240, 653],
		[252, 654],
	]);
	const sc = kf(f, [
		[150, 0.84],
		[154, 0.86],
		[162, 0.93],
		[174, 0.96],
		[186, 1.0],
		[204, 1.0],
		[240, 0.99],
		[252, 0.98],
	]);
	const rot = kf(f, [
		[150, 6],
		[156, -7],
		[166, -4],
		[172, -2.5],
		[180, 1],
		[188, 3],
		[196, 4.5],
		[204, 5.5],
		[226, 6],
		[240, 4.5],
		[252, 4],
	]);

	// 当前年份：i 次换年之后 = 2019+i（末次 → 2024）
	let year = 2018;
	for (let i = 0; i < FLIPS.length; i++) if (f >= FLIPS[i]) year = 2019 + i;

	// 折叠进度（f227→f231.5）
	const fold = easeOut(ramp(f, 227, 231.5));
	const openOp = 1 - ramp(f, 228, 231);
	const foldedOp = ramp(f, 228.5, 232);
	const endOp = 1 - ramp(f, 250, 253.5);

	// 每次换年的飞页（u = f - T ∈ [6.5, 15.8]）
	const flyers = FLIPS.map((t0, i) => {
		const u = f - t0;
		if (u < 6.3 || u > 15.9) return null;
		const fx = kf(u, FLY_U.map((ku, k) => [ku, FLY_X[k]] as [number, number]));
		const fy = kf(u, FLY_U.map((ku, k) => [ku, FLY_Y[k]] as [number, number]));
		const fr = kf(u, FLY_U.map((ku, k) => [ku, FLY_R[k]] as [number, number]));
		const fs = kf(u, FLY_U.map((ku, k) => [ku, FLY_S[k]] as [number, number]));
		const fb = kf(u, FLY_U.map((ku, k) => [ku, FLY_B[k]] as [number, number]));
		const op = (1 - ramp(u, 14.9, 15.8)) * 0.9;
		return (
			<div
				key={i}
				style={{
					position: 'absolute',
					left: fx,
					top: fy,
					width: CAL_W,
					height: CAL_H,
					transform: `translate(-50%, -50%) rotate(${fr}deg) scale(${fs})`,
					opacity: op,
					filter: fb > 0.05 ? `blur(${fb.toFixed(2)}px)` : undefined,
					borderRadius: 4,
					background:
						'linear-gradient(135deg, rgba(216,230,252,0.58) 0%, rgba(186,206,245,0.52) 45%, rgba(158,186,236,0.48) 100%)',
					boxShadow: '0 20px 44px rgba(40,60,120,0.16)',
					overflow: 'hidden',
				}}
			>
				{/* 飞页版面：细线表格框 + 横线 + 底部蓝灰厚边 */}
				<div
					style={{
						position: 'absolute',
						left: 50,
						top: 36,
						width: CAL_W - 170,
						height: 148,
						border: '1.4px solid rgba(74,98,156,0.55)',
						borderRadius: 2,
					}}
				>
					{[0, 1, 2, 3, 4].map((k) => (
						<div
							key={k}
							style={{
								position: 'absolute',
								left: 10,
								right: 10,
								top: 24 + k * 25,
								height: 1.5,
								background: 'rgba(104,126,180,0.32)',
							}}
						/>
					))}
				</div>
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						bottom: 0,
						height: 68,
						background: 'linear-gradient(180deg,#7890BE 0%,#6179A8 100%)',
					}}
				/>
			</div>
		);
	});

	// header 撕纸卷起（u = f - T ∈ [1, 8.2]）
	const peels = FLIPS.map((t0, i) => {
		const u = f - t0;
		if (u < 0.8 || u > 8.2) return null;
		const p = clamp01((u - 1) / 6);
		const left = lerp(4, -36, p);
		const top = lerp(0, -28, p);
		const rz = lerp(-3, -24, p) - (p > 0.72 ? ((p - 0.72) / 0.28) * 46 : 0);
		const op = 1 - ramp(u, 6.8, 8.2);
		const bl = kf(u, [
			[1, 0],
			[5, 0.2],
			[6.5, 6],
			[8.2, 8],
		]);
		return (
			<div
				key={`p${i}`}
				style={{
					position: 'absolute',
					left,
					top,
					width: 196,
					height: 58,
					transform: `rotate(${rz.toFixed(1)}deg)`,
					transformOrigin: '0% 100%',
					opacity: op,
					filter: bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : undefined,
					borderRadius: 3,
					background: 'linear-gradient(180deg, rgba(248,251,255,0.82) 0%, rgba(214,226,247,0.74) 100%)',
					boxShadow: '0 6px 14px rgba(30,50,110,0.25)',
					overflow: 'hidden',
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: SANS,
						fontWeight: 600,
						fontSize: 30,
						letterSpacing: '-0.01em',
						color: 'rgba(28,42,86,0.55)',
						transform: `rotate(${(p * -4).toFixed(1)}deg)`,
					}}
				>
					Calendar
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, background: 'rgba(20,30,60,0.35)'}} />
			</div>
		);
	});

	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{/* ——— 打开的日历卡（f148–231） ——— */}
			{openOp > 0.01 && (
				<div
					style={{
						position: 'absolute',
						left: cx,
						top: cy,
						width: CAL_W,
						height: CAL_H,
						transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`,
						opacity: openOp,
					}}
				>
					{/* 后面扇形页叠（右 / 左薄边） */}
					{[2, 1].map((k) => (
						<div
							key={k}
							style={{
								position: 'absolute',
								inset: 0,
								borderRadius: 3,
								background: k === 2 ? '#0E1830' : '#13204A',
								transform: `rotate(${k * 1.6}deg) translate(${k * 3}px, ${-k * 1.5}px)`,
								transformOrigin: '12% 0%',
								boxShadow: '0 14px 30px rgba(12,24,60,0.22)',
							}}
						/>
					))}
					{/* 左侧薄页边 */}
					<div
						style={{
							position: 'absolute',
							left: -6,
							top: 14,
							bottom: 12,
							width: 10,
							borderRadius: 2,
							background: '#F4F8FF',
							boxShadow: '-2px 2px 0 #C9D5EE, -4px 4px 0 #E6EDF9',
						}}
					/>
					{/* 卡片主体 */}
					<div
						style={{
							position: 'absolute',
							inset: 0,
							borderRadius: 4,
							overflow: 'hidden',
							boxShadow: '0 18px 40px rgba(15,28,70,0.32)',
							display: 'flex',
							flexDirection: 'column',
						}}
					>
						{/* 白色 header */}
						<div
							style={{
								height: CAL_HDR,
								background: 'linear-gradient(180deg,#FFFFFF 0%,#EBF1FA 100%)',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontFamily: SANS,
								fontWeight: 600,
								fontSize: 30,
								color: C.navy,
								letterSpacing: '-0.01em',
							}}
						>
							Calendar
						</div>
						{/* 深蓝 body + 年份 */}
						<div
							style={{
								flex: 1,
								background: 'linear-gradient(135deg,#060A16 0%,#0A1024 55%,#131C38 100%)',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
							}}
						>
							<span
								style={{
									fontFamily: SANS,
									fontWeight: 800,
									fontSize: 114,
									letterSpacing: '-0.03em',
									color: '#FFFFFF',
									marginTop: 2,
									transform: 'scaleX(0.80)',
								}}
							>
								{year}
							</span>
						</div>
					</div>
					{/* 两枚订书钉环 */}
					{[-118, 104].map((px, i) => (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: CAL_W / 2 + px,
								top: 8,
								width: 10,
								height: 30,
								borderRadius: 5,
								background: i === 0 ? '#26314E' : '#4B5B80',
								boxShadow: 'inset 2px 0 0 rgba(255,255,255,0.65)',
							}}
						/>
					))}
					{/* header 撕纸卷起 */}
					{peels}
				</div>
			)}

			{/* ——— 飞页 ——— */}
			{flyers}

			{/* ——— 折叠件（f228–253）：背页暗片 + 上盖深蓝面 + 前翻内页渐变面 + 两枚钉 ——— */}
			{foldedOp > 0.01 && (
				<svg
					width={W}
					height={H}
					viewBox={`0 0 ${W} ${H}`}
					style={{
						position: 'absolute',
						inset: 0,
						opacity: foldedOp * endOp,
						transform: `translate(${lerp(10, 0, fold)}px, ${lerp(-14, 0, fold)}px) scale(${lerp(1.12, 1, fold)})`,
						transformOrigin: '300px 660px',
						filter: `blur(${(1 - fold) * 3}px)`,
					}}
				>
					<defs>
						<linearGradient id="s2flap" x1="0.05" y1="0" x2="0.75" y2="1">
							<stop offset="0%" stopColor="#0C1534" />
							<stop offset="45%" stopColor="#101E4A" />
							<stop offset="100%" stopColor="#223270" />
						</linearGradient>
					</defs>
					{/* 底部投影 */}
					<ellipse cx={330} cy={868} rx={150} ry={22} fill="rgba(20,36,86,0.24)" style={{filter: 'blur(12px)'}} />
					{/* 左侧背后页暗片 */}
					<polygon points="138,516 172,500 172,842" fill="#0C142C" />
					{/* 上盖：深蓝黑面 */}
					<polygon points="172,500 452,509 451,636 170,640" fill="#0A1024" />
					{/* 右下后页露边 */}
					<polygon points="451,636 468,770 465,795 448,786" fill="#0B1128" />
					{/* 前翻内页：深蓝→钢蓝渐变 */}
					<polygon points="170,640 451,636 506,776 172,838" fill="url(#s2flap)" />
					<polyline points="170,640 172,838" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth={1.6} />
					<polyline points="172,838 506,776" fill="none" stroke="rgba(160,180,230,0.35)" strokeWidth={1.2} />
					{/* 两枚钉 */}
					<rect x={254} y={470} width={5} height={30} rx={2.5} fill="#E8EEF9" stroke="#94A3C4" strokeWidth={1} />
					<rect x={482} y={478} width={6} height={36} rx={3} fill="#E8EEF9" stroke="#94A3C4" strokeWidth={1} />
				</svg>
			)}
		</AbsoluteFill>
	);
};

// ============================================================
// S3 · f 252–371：三张黑卡（Same Habits / Same Emotions / same lack of structure）
// ============================================================
type CardCfg = {
	lines: string[];
	w: number;
	h: number;
	r: number;
	fs: number;
	weight: number;
	italic?: boolean;
	cx: Array<[number, number]>;
	cy: Array<[number, number]>;
	rot: Array<[number, number]>;
	blur: Array<[number, number]>;
	textRot: number;
	lineH?: number;
	sx?: number;
	tx?: number;
};

const S3_CARDS: CardCfg[] = [
	{
		lines: ['Same Habits'],
		w: 455,
		h: 168,
		r: 27,
		fs: 44,
		weight: 700,
		cx: [
			[252, -230],
			[255, 60],
			[258, 250],
			[264, 405],
			[272, 360],
			[282, 340],
			[300, 347],
			[350, 347],
			[368, 350],
		],
		cy: [
			[252, 560],
			[264, 530],
			[300, 507],
			[330, 491],
			[350, 483],
			[368, 471],
		],
		rot: [
			[252, 4],
			[256, 2.2],
			[300, 2.2],
			[330, 9],
			[350, 13.3],
			[368, 13],
		],
		blur: [
			[252, 9],
			[258, 5],
			[264, 2],
			[272, 0.6],
			[282, 0],
		],
		textRot: 0,
	},
	{
		lines: ['Same Emotions'],
		w: 540,
		h: 198,
		r: 30,
		fs: 55,
		sx: 0.87,
		tx: 0.032,
		weight: 800,
		cx: [
			[254, -280],
			[258, 0],
			[264, 210],
			[270, 330],
			[278, 441],
			[286, 400],
			[296, 366],
			[300, 351.5],
			[350, 354.5],
			[368, 357.5],
		],
		cy: [
			[254, 703],
			[300, 708],
			[330, 715],
			[350, 705],
			[368, 700],
		],
		rot: [
			[255, -4],
			[264, 0],
			[300, 0.6],
			[330, 6],
			[350, 6.9],
			[368, 7],
		],
		blur: [
			[255, 8],
			[262, 5],
			[276, 1.6],
			[286, 0.4],
			[296, 0],
		],
		textRot: 0,
	},
	{
		lines: ['same lack', 'of structure'],
		w: 657,
		h: 258,
		r: 35,
		fs: 58,
		sx: 0.95,
		tx: 0.055,
		weight: 800,
		italic: true,
		cx: [
			[252, 900],
			[284, 895],
			[287, 700],
			[290, 420],
			[293, 290],
			[297, 350],
			[300, 377],
			[330, 362],
			[350, 367],
			[368, 370],
		],
		cy: [
			[252, 997],
			[300, 1030],
			[330, 1052],
			[350, 1084],
			[368, 1104],
		],
		rot: [
			[252, -7],
			[285, -7],
			[290, -3],
			[300, -1.3],
			[330, 2.4],
			[350, -3.2],
			[368, -4],
		],
		blur: [
			[286, 8],
			[292, 4],
			[298, 0.8],
			[304, 0],
		],
		textRot: 0,
		lineH: 1.06,
	},
];

export const S3: React.FC<{f: number}> = ({f}) => {
	if (f < 252 || f > 371) return null;
	const sceneBlur = kf(f, [
		[252, 0],
		[320, 0.4],
		[330, 2.0],
		[350, 1.6],
		[366, 2.0],
	]);
	return (
		<AbsoluteFill style={{pointerEvents: 'none', filter: `blur(${sceneBlur}px)`}}>
			{S3_CARDS.map((c, i) => {
				const cx = kf(f, c.cx);
				const cy = kf(f, c.cy);
				const rot = kf(f, c.rot);
				const bl = kf(f, c.blur);
				if (cx < -340 || cx > 1010) return null;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: cx,
							top: cy,
							width: c.w,
							height: c.h,
							transform: `translate(-50%, -50%) rotate(${rot}deg)`,
							borderRadius: c.r,
							background:
								'linear-gradient(105deg, #010305 0%, #02050B 58%, #060C24 70%, #101A50 82%, #1E2C7C 92%, #3544A6 100%)',
							boxShadow: '0 18px 40px rgba(8,16,50,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							filter: bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : undefined,
						}}
					>
						<div
							style={{
								transform: `rotate(${c.textRot}deg) translateX(${c.w * (c.tx ?? 0.02)}px) scaleX(${c.sx ?? 1})`,
								fontFamily: SANS,
								fontWeight: c.weight,
								fontStyle: c.italic ? 'italic' : 'normal',
								fontSize: c.fs,
								lineHeight: c.lineH ?? 1.1,
								letterSpacing: '-0.015em',
								color: '#FFFFFF',
								textAlign: 'center',
								whiteSpace: 'pre',
								textShadow: '0 2px 10px rgba(0,0,0,0.4)',
							}}
						>
							{c.lines.join('\n')}
						</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};