import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from './Scenes';
import {C, H, IMPACT, SANS, SERIF, W, clamp01, easeOut, kf, lerp, ramp} from './theme';

// ============================================================
// S4 · f 364–540：星球穹顶 + 钢笔下探 + 黑珠变珍珠（v30.3：钢笔按 f390/f514 逐行实测重画）
//   实测：f390 笔尖 y≈447、黑珠 (361,497) r20；穹顶固定圆 (360,1362) r702 顶 y=660
// ============================================================
const PEN_DY: number[] = [0, 20, 40, 70, 100, 130, 160, 190, 220, 260, 300, 340, 380, 410, 440, 470, 500, 530, 560, 600, 650, 700, 750, 800, 835, 1250];
const PEN_HA: number[] = [0, 28.0, 46.0, 63.0, 77.0, 87.0, 96.0, 104.0, 110.0, 117.0, 121.0, 127.0, 131.8, 135.5, 142.0, 144.5, 146.0, 146.6, 146.8, 147.0, 147.0, 147.0, 147.0, 147.2, 147.4, 150.0];
const PEN_HB: number[] = [0, 26.0, 42.8, 58.6, 71.6, 80.9, 89.3, 96.7, 102.3, 108.8, 112.5, 118.3, 123.9, 126.0, 128.3, 130.3, 132.3, 134.3, 136.3, 139.0, 142.3, 145.6, 149.0, 152.3, 154.5, 154.5];

// 半宽 h(dy,f)：f390 型（A）↔ f514 型（B）线性混合；单一外轮廓闭合（实测中心恒为 x=360）
const penOuterAt = (mix: number): string => {
	const hs = PEN_DY.map((_, i) => PEN_HA[i] + (PEN_HB[i] - PEN_HA[i]) * mix);
	const left = PEN_DY.map((dy, i) => `L${-hs[i].toFixed(1)} ${-dy}`).join(' ');
	const right = PEN_DY.map((dy, i) => [dy, hs[i]] as [number, number])
		.reverse()
		.map(([dy, h]) => `L${h.toFixed(1)} ${-dy}`)
		.join(' ');
	return `M0 0 ${left} L-${hs[hs.length - 1]} -1250 L${hs[hs.length - 1]} -1250 ${right} Z`;
};

export const S4: React.FC<{f: number}> = ({f}) => {
	if (f < 364 || f > 540) return null;
	// 珠心 y（实测：f390 497 → f460 826 → f514 878 → f530 865）
	const by = kf(f, [
		[364, 360],
		[376, 478],
		[390, 497],
		[400, 528],
		[416, 600],
		[432, 700],
		[448, 785],
		[460, 826],
		[472, 855],
		[480, 868],
		[514, 878],
		[530, 865],
		[540, 860],
	]);
	const br = kf(f, [
		[364, 16],
		[390, 20],
		[460, 24],
		[480, 26],
		[514, 29],
		[530, 30],
		[540, 30],
	]);
	const gap = kf(f, [
		[364, 34],
		[390, 30],
		[480, 18],
		[514, 14],
		[540, 12],
	]);
	const T = by - br - gap;
	const pearl = ramp(f, 458, 474);
	const glow = ramp(f, 460, 480);
	const bx = 361;
	const slitL = 169 + clamp01((T - 450) / 400) * 20;
	const px = 360;
	const penOuter = penOuterAt(clamp01((f - 420) / 80));
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				<defs>
					<radialGradient id="s4dome" gradientUnits="userSpaceOnUse" cx={360} cy={660} r={700}>
						<stop offset="0%" stopColor="#223493" />
						<stop offset="6%" stopColor="#1E2E88" />
						<stop offset="15%" stopColor="#14206A" />
						<stop offset="23%" stopColor="#0B1446" />
						<stop offset="33%" stopColor="#050C2E" />
						<stop offset="45%" stopColor="#02071E" />
						<stop offset="100%" stopColor="#01071E" />
					</radialGradient>
					<linearGradient id="s4pen" gradientUnits="userSpaceOnUse" x1={-160} y1={0} x2={160} y2={0}>
						<stop offset="0%" stopColor="#010A1D" />
						<stop offset="21.9%" stopColor="#030E2B" />
						<stop offset="28.75%" stopColor="#071433" />
						<stop offset="30.6%" stopColor="#2A4092" />
						<stop offset="40.6%" stopColor="#2B469E" />
						<stop offset="50%" stopColor="#395AC2" />
						<stop offset="53.4%" stopColor="#3E5ECA" />
						<stop offset="59.4%" stopColor="#405FCB" />
						<stop offset="65.6%" stopColor="#3859C2" />
						<stop offset="71.9%" stopColor="#213796" />
						<stop offset="73.75%" stopColor="#14236B" />
						<stop offset="90.6%" stopColor="#0B163E" />
						<stop offset="100%" stopColor="#071027" />
					</linearGradient>
					<radialGradient id="s4ballDark" cx="0.70" cy="0.50" r="0.78">
						<stop offset="0%" stopColor="#8FA9E8" />
						<stop offset="18%" stopColor="#3E5DBE" />
						<stop offset="42%" stopColor="#27408E" />
						<stop offset="72%" stopColor="#0E1C46" />
						<stop offset="100%" stopColor="#020B25" />
					</radialGradient>
					<radialGradient id="s4pearl" cx="0.30" cy="0.28" r="0.85">
						<stop offset="0%" stopColor="#FFFFFF" />
						<stop offset="22%" stopColor="#EAF7FF" />
						<stop offset="42%" stopColor="#C8E6F4" />
						<stop offset="60%" stopColor="#9FCEE2" />
						<stop offset="78%" stopColor="#74AECB" />
						<stop offset="92%" stopColor="#5E96B5" />
						<stop offset="100%" stopColor="#568CAB" />
					</radialGradient>
					<radialGradient id="s4glow" cx="0.5" cy="0.5" r="0.5">
						<stop offset="0%" stopColor="rgba(130,180,255,0.30)" />
						<stop offset="55%" stopColor="rgba(90,140,255,0.12)" />
						<stop offset="100%" stopColor="rgba(90,140,255,0)" />
					</radialGradient>
				</defs>

				{/* 星球穹顶（顶部圆光衰减：实测顶缘 (27,39,122) → 底 (2,9,37)） */}
				<circle cx={360} cy={1354} r={702} fill="url(#s4dome)" />

				{/* 珍珠光晕 */}
				{glow > 0.01 && <circle cx={bx} cy={by} r={br * 2.2} fill="url(#s4glow)" opacity={glow} />}

				{/* 钢笔（外轮廓 + 横向单渐变；笔轴 x 随帧 360→368） */}
				<g transform={`translate(${px.toFixed(1)} ${T.toFixed(1)})`}>
					<path d={penOuter} fill="url(#s4pen)" />
					{/* 笔缝双白线（实测 f390 长 ≈169、f514 仍 ≈180） */}
					<line x1={-1} y1={-4} x2={-35} y2={-slitL} stroke="#EEF4FF" strokeWidth={3.2} strokeLinecap="round" opacity={0.94} />
					<line x1={1} y1={-4} x2={37} y2={-slitL} stroke="#EEF4FF" strokeWidth={3.2} strokeLinecap="round" opacity={0.94} />
				</g>

				{/* 球 → 珍珠 */}
				{pearl < 0.99 && <circle cx={bx} cy={by} r={br} fill="url(#s4ballDark)" opacity={1 - pearl} />}
				{pearl > 0.01 && (
					<g opacity={pearl}>
						<circle cx={bx} cy={by} r={br} fill="url(#s4pearl)" />
						<ellipse cx={bx - br * 0.32} cy={by - br * 0.44} rx={br * 0.2} ry={br * 0.13} fill="rgba(255,255,255,0.5)" style={{filter: 'blur(1.5px)'}} />
					</g>
				)}
			</svg>
		</AbsoluteFill>
	);
};

// ============================================================
// S5 · f 484–540：Everything / Changes（超窄重体 Impact 120px）
// ============================================================
export const S5: React.FC<{f: number}> = ({f}) => {
	if (f < 484 || f > 540) return null;
	const eOp = ramp(f, 484, 494);
	const eDy = lerp(10, 0, easeOut(ramp(f, 484, 496)));
	const cOp = ramp(f, 488, 497);
	const cSc = kf(f, [
		[488, 1.16],
		[497, 1.0],
		[540, 1.0],
	]);
	const cDy = lerp(14, 0, easeOut(ramp(f, 488, 499)));
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div
				style={{
					position: 'absolute',
					left: 298,
					top: 1018 + eDy,
					transform: 'translate(-50%, -50%)',
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 47,
					letterSpacing: '0.005em',
					color: '#F5F8FF',
					opacity: eOp,
					whiteSpace: 'nowrap',
				}}
			>
				Everything
			</div>
			<div
				style={{
					position: 'absolute',
					left: 367,
					top: 1091 + cDy,
					transform: `translate(-50%, -50%) scale(${cSc})`,
					fontFamily: IMPACT,
					fontWeight: 400,
					fontSize: 120,
					lineHeight: 1,
					letterSpacing: '0em',
					color: '#FFFFFF',
					opacity: cOp,
					whiteSpace: 'nowrap',
				}}
			>
				Changes
			</div>
		</AbsoluteFill>
	);
};

// ============================================================
// S6 · f 528–636：上升阶梯折线图 + Invested / Withdrawn 标签 + 40.256 余影
//  CHART = 参考 f600 逐像素提取的折线（世界坐标 = f600 屏幕坐标）；左侧按台阶母题延展
// ============================================================
const CHART: Array<[number, number]> = [
	[-460, 1420],
	[-400, 1340],
	[-350, 1280],
	[-310, 1250],
	[-275, 1226],
	[-225, 1146],
	[-175, 1144],
	[-165, 1119],
	[-155, 1106],
	[-145, 1081],
	[-135, 1066],
	[-105, 1054],
	[-35, 1042],
	[-5, 987],
	[15, 961],
	[95, 946],
	[115, 938],
	[125, 928],
	[165, 862],
	[175, 855],
	[185, 853],
	[225, 854],
	[275, 828],
	[325, 753],
	[335, 749],
	[375, 756],
	[385, 754],
	[435, 711],
	[475, 655],
	[485, 651],
	[525, 666],
	[605, 574],
	[615, 566],
	[655, 579],
	[665, 570],
	[695, 524],
	[735, 492],
	[800, 455],
];

const CUM: number[] = (() => {
	const out = [0];
	for (let i = 1; i < CHART.length; i++) {
		const dx = CHART[i][0] - CHART[i - 1][0];
		const dy = CHART[i][1] - CHART[i - 1][1];
		out.push(out[i - 1] + Math.hypot(dx, dy));
	}
	return out;
})();
const TOTAL_LEN = CUM[CUM.length - 1];
const fracAtX = (x: number): number => {
	if (x <= CHART[0][0]) return 0;
	for (let i = 1; i < CHART.length; i++) {
		if (x <= CHART[i][0]) {
			const t = (x - CHART[i - 1][0]) / (CHART[i][0] - CHART[i - 1][0]);
			return (CUM[i - 1] + t * (CUM[i] - CUM[i - 1])) / TOTAL_LEN;
		}
	}
	return 1;
};

// 标签世界坐标（v30.4：逐帧屏幕 bbox 中心 − 新相机位移换算）
const INV_X: Array<[number, number]> = [
	[534, -104],
	[538, -104],
	[542, -97],
	[546, -90],
	[550, -90],
	[554, -99],
	[558, -108],
	[562, -117],
	[566, -124],
	[570, -130],
	[574, -136],
	[578, -134],
	[582, -126],
	[590, -150],
	[596, -420],
];
const INV_Y: Array<[number, number]> = [
	[534, 948],
	[538, 948],
	[542, 922],
	[546, 907],
	[550, 900],
	[554, 893],
	[558, 887],
	[562, 884],
	[566, 881],
	[570, 880],
	[574, 881],
	[578, 880],
	[582, 872],
	[590, 860],
	[596, 850],
];
const WD_X: Array<[number, number]> = [
	[534, 330],
	[538, 332],
	[542, 363],
	[546, 391],
	[550, 406],
	[554, 410],
	[558, 424],
	[562, 423],
	[566, 423],
	[570, 422],
	[574, 418],
	[578, 420],
	[582, 432],
	[586, 442],
	[590, 444],
	[594, 441],
	[598, 436],
	[602, 436],
	[606, 437],
	[610, 438],
	[618, 437],
	[628, 438],
];
const WD_Y: Array<[number, number]> = [
	[534, 575],
	[538, 575],
	[542, 546],
	[546, 530],
	[550, 525],
	[554, 523],
	[558, 523],
	[562, 525],
	[566, 527],
	[570, 528],
	[574, 530],
	[578, 529],
	[582, 519],
	[586, 512],
	[590, 512],
	[594, 516],
	[598, 519],
	[602, 518],
	[606, 516],
	[610, 515],
	[614, 514],
	[622, 513],
	[628, 514],
];

export const S6: React.FC<{f: number}> = ({f}) => {
	if (f < 524 || f > 640) return null;
	const cx = kf(f, [
		[526, 0],
		[530, 8],
		[536, 18],
		[540, 40],
		[544, 63],
		[548, 91.5],
		[552, 105.5],
		[556, 120],
		[560, 136.5],
		[564, 154.5],
		[568, 176.5],
		[572, 196.5],
		[576, 220.5],
		[580, 248.5],
		[584, 290.5],
		[588, 312.5],
		[592, 335.5],
		[596, 345.5],
		[600, 366],
		[604, 384.5],
		[608, 405],
		[612, 425],
		[616, 446.5],
		[620, 449],
		[628, 449],
	]);
	const cy = kf(f, [
		[526, 1185],
		[530, 1150],
		[536, 1102],
		[540, 1064],
		[544, 1030.5],
		[548, 1004.4],
		[552, 974.8],
		[556, 943.2],
		[560, 909.6],
		[564, 877.4],
		[568, 842.1],
		[572, 810.9],
		[576, 779.6],
		[580, 747],
		[584, 703.8],
		[588, 682.5],
		[592, 663.5],
		[596, 655.9],
		[600, 641.8],
		[604, 630.5],
		[608, 618],
		[612, 606],
		[616, 591.8],
		[620, 590],
		[628, 590.5],
	]);
	const endX = kf(f, [
		[524, -260],
		[530, -190],
		[536, -100],
		[542, 120],
		[548, 480],
		[556, 560],
		[570, 600],
		[580, 640],
		[590, 680],
		[600, 710],
		[608, 745],
		[616, 790],
		[628, 800],
	]);
	const p = Math.max(0.001, fracAtX(endX));
	const pts = CHART.map((q) => `${(q[0] - cx + 360).toFixed(1)},${(q[1] - cy + 640).toFixed(1)}`).join(' ');
	const invX = cx - 360;
	const invY = cy - 640;

	const invOp = ramp(f, 533, 537) * (1 - ramp(f, 594, 599));
	const wdOp = ramp(f, 531, 535);
	const numOp = kf(f, [
		[524, 0.42],
		[534, 0.46],
		[540, 0.36],
		[548, 0.24],
		[556, 0.07],
		[560, 0],
	]);
	const nX = kf(f, [
		[524, 60],
		[536, 0],
		[548, -250],
		[556, -330],
		[560, -380],
	]);
	const nY = kf(f, [
		[524, 800],
		[536, 870],
		[548, 1060],
		[552, 1130],
		[560, 1220],
	]);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				<polyline
					points={pts}
					fill="none"
					stroke="#FFFFFF"
					strokeWidth={4.2}
					strokeLinejoin="round"
					strokeLinecap="round"
					pathLength={1000}
					strokeDasharray={`${(p * 1000).toFixed(1)} 1000`}
					style={{filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.8))'}}
				/>
			</svg>

			{/* Invested + 折角括号 */}
			{invOp > 0.01 && (
				<div
					style={{
						position: 'absolute',
						left: kf(f, INV_X) - invX,
						top: kf(f, INV_Y) - invY,
						transform: 'translate(-50%, -50%)',
						fontFamily: SANS,
						fontWeight: 500,
						fontSize: 19,
						color: '#2A3A5E',
						whiteSpace: 'nowrap',
						opacity: invOp,
					}}
				>
					Invested
					<svg width={60} height={60} viewBox="0 0 60 60" style={{position: 'absolute', left: '70%', top: '85%', overflow: 'visible'}}>
						<polyline points="0,0 0,50 -40,50" fill="none" stroke="#2A3A5E" strokeWidth={1.8} />
					</svg>
				</div>
			)}

			{/* Withdrawn */}
			{wdOp > 0.01 && (
				<div
					style={{
						position: 'absolute',
						left: kf(f, WD_X) - invX,
						top: kf(f, WD_Y) - invY,
						transform: 'translate(-50%, -50%)',
						fontFamily: SANS,
						fontWeight: 500,
						fontSize: 19,
						color: '#2A3A5E',
						whiteSpace: 'nowrap',
						opacity: wdOp,
					}}
				>
					Withdrawn
				</div>
			)}

			{/* 40.256 余影 */}
			{numOp > 0.01 && (
				<>
					<div
						style={{
							position: 'absolute',
							left: nX,
							top: nY,
							fontFamily: SANS,
							fontWeight: 500,
							fontSize: 200,
							letterSpacing: '-0.02em',
							color: 'rgba(255,255,255,0.85)',
							whiteSpace: 'nowrap',
							opacity: numOp,
							filter: 'blur(5px)',
						}}
					>
						40.256
					</div>
					<div
						style={{
							position: 'absolute',
							left: nX + 4,
							top: nY + 230,
							fontFamily: SANS,
							fontWeight: 400,
							fontSize: 40,
							color: 'rgba(255,255,255,0.85)',
							whiteSpace: 'nowrap',
							opacity: numOp * 0.5,
						}}
					>
						Expectation
					</div>
				</>
			)}
		</AbsoluteFill>
	);
};

// ============================================================
// S7 · f 629–712：黑场玻璃人头像（细白圆环头 + 蓝紫渐变拱形身体）
// ============================================================
export const S7: React.FC<{f: number}> = ({f}) => {
	if (f < 629 || f > 714) return null;
	const hx = kf(f, [
		[630, 350],
		[670, 333],
		[700, 341],
	]);
	const hy = 643;
	const r = 58;
	return (
		<AbsoluteFill style={{background: C.blackStage}}>
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(520px 520px at 360px 800px, rgba(22,34,84,0.45) 0%, rgba(8,14,40,0.16) 55%, rgba(2,7,18,0) 100%)',
				}}
			/>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				<defs>
					{/* 头内光：底部蓝紫月牙（实测底部 (67,81,177) → 顶部 (7,13,49)） */}
					<radialGradient id="s7head" cx="0.5" cy="0.32" r="0.85">
						<stop offset="0%" stopColor="rgba(3,6,20,0)" />
						<stop offset="42%" stopColor="rgba(5,9,30,0.3)" />
						<stop offset="60%" stopColor="rgba(16,26,92,0.7)" />
						<stop offset="68%" stopColor="rgba(46,70,210,0.92)" />
						<stop offset="73%" stopColor="rgba(110,140,255,1)" />
						<stop offset="82%" stopColor="rgba(44,64,190,0.7)" />
						<stop offset="100%" stopColor="rgba(12,20,66,0.35)" />
					</radialGradient>
					{/* 身体：顶部柔光居中，向下渐隐 */}
					<radialGradient id="s7body" cx="0.5" cy="0" r="1.08">
						<stop offset="0%" stopColor="rgba(40,58,165,0.85)" />
						<stop offset="30%" stopColor="rgba(26,42,120,0.72)" />
						<stop offset="55%" stopColor="rgba(14,24,78,0.45)" />
						<stop offset="80%" stopColor="rgba(6,12,36,0.18)" />
						<stop offset="100%" stopColor="rgba(2,7,22,0)" />
					</radialGradient>
				</defs>
				{/* 身体（实测宽 ≈300，顶 y≈700，圆肩） */}
				<path
					d={`M${hx - 148} 1010 L${hx - 148} 830 C${hx - 148} 752 ${hx - 92} 704 ${hx} 698 C${hx + 92} 704 ${hx + 148} 752 ${hx + 148} 830 L${hx + 148} 1010 Z`}
					fill="url(#s7body)"
				/>
				{/* 头：底部蓝紫内光 + 细白环 */}
				<circle cx={hx} cy={hy} r={r} fill="#05091C" />
				<circle cx={hx} cy={hy} r={r} fill="url(#s7head)" />
				<circle cx={hx} cy={hy} r={r - 1} fill="none" stroke="rgba(196,208,236,0.72)" strokeWidth={2} />
			</svg>
		</AbsoluteFill>
	);
};

// ============================================================
// S8 · f 700–757：倾斜玻璃任务清单
//   v30.3：文字中心对齐实测 bbox 中心；复选框为小号倾斜 ▱ 位于文字左侧；蓝勾骑在框上方
// ============================================================
type RowCfg = {
	label: string;
	fs: number;
	cx: Array<[number, number]>;
	cy: Array<[number, number]>;
	blur: number;
	check: Array<[number, number]>;
	boxW: number;
	boxH: number;
	gapK?: number;
};

const S8_ROWS: RowCfg[] = [
	{
		label: 'Task 1',
		fs: 53,
		cx: [
			[700, 325],
			[712, 315],
			[730, 312],
			[746, 310],
		],
		cy: [
			[700, 586],
			[712, 574],
			[730, 562],
			[746, 552],
		],
		blur: 0.6,
		check: [
			[707, 0.2],
			[712, 1],
		],
		boxW: 70,
		boxH: 50,
		gapK: 1.2,
	},
	{
		label: 'Task 2',
		fs: 59,
		cx: [
			[700, 309],
			[712, 305],
			[730, 302],
			[746, 301],
		],
		cy: [
			[700, 667],
			[712, 657],
			[730, 652],
			[746, 643],
		],
		blur: 0.8,
		check: [
			[713, 0],
			[718, 0.55],
			[723, 1],
		],
		boxW: 80,
		boxH: 60,
		gapK: 1.35,
	},
	{
		label: 'Task 3',
		fs: 74,
		cx: [
			[700, 508],
			[712, 468],
			[726, 292],
			[746, 292],
		],
		cy: [
			[700, 820],
			[712, 806],
			[730, 785],
			[746, 785],
		],
		blur: 2.2,
		check: [
			[717, 0],
			[722, 0.6],
			[726, 1],
		],
		boxW: 95,
		boxH: 88,
		gapK: 1.38,
	},
	{
		label: 'Task 4',
		fs: 133,
		cx: [
			[700, 605],
			[712, 530],
			[724, 315],
			[746, 308],
		],
		cy: [
			[700, 1180],
			[712, 1070],
			[726, 996],
			[746, 992],
		],
		blur: 6.5,
		check: [
			[740, 0],
			[750, 0.4],
		],
		boxW: 110,
		boxH: 100,
		gapK: 1.38,
	},
	{
		label: 'Task 5',
		fs: 150,
		cx: [
			[700, 300],
			[746, 335],
		],
		cy: [
			[700, 1510],
			[746, 1300],
		],
		blur: 10,
		check: [
			[740, 0],
			[750, 0.4],
		],
		boxW: 120,
		boxH: 110,
		gapK: 1.38,
	},
];

export const S8: React.FC<{f: number}> = ({f}) => {
	if (f < 700 || f > 757) return null;
	const out = ramp(f, 750.5, 758.5);
	const opOut = 1 - out;
	const blurOut = out * 8;
	const blurIn = (1 - ramp(f, 700, 710)) * 7;
	const dyOut = -24 * out;
	const lift = kf(f, [
		[700, 16],
		[712, 4],
		[746, -14],
		[752, -60],
		[757, -120],
	]);
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: opOut}}>
			<Background f={f} />
			<AbsoluteFill style={{transform: `translateY(${(lift + dyOut).toFixed(1)}px) scale(${(1 + out * 0.16).toFixed(3)})`, transformOrigin: '360px 650px', filter: blurIn + blurOut > 0.05 ? `blur(${(blurIn + blurOut).toFixed(1)}px)` : undefined}}>
				{/* 玻璃面板：磨砂白 */}
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background: 'rgba(232,240,255,0.30)',
						backdropFilter: 'blur(14px)',
						WebkitBackdropFilter: 'blur(14px)',
						clipPath: 'polygon(0px 662px, 698px 484px, 760px 556px, 760px 1500px, 0px 1500px)',
					}}
				/>
				<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
					<polyline points="0,662 698,484 760,556" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
				</svg>
				{S8_ROWS.map((r, i) => {
					const cx = kf(f, r.cx);
					const cy = kf(f, r.cy);
					const p = kf(f, r.check);
					const gap = r.fs * (r.gapK ?? 1.2);
					const boxTop = (r.fs - r.boxH) / 2 + r.fs * 0.04;
					const boxLeft = -gap - r.boxW;
					const chkW = r.boxW * 0.72;
					const chkH = r.boxH * 0.5;
					const chkLeft = boxLeft + r.boxW * 0.14;
					const chkTop = boxTop + r.boxH * 0.25;
					const sw = ((r.fs * 0.06) * 100) / chkW;
					const bl = r.blur + blurOut * 0.4 + blurIn * 0.5;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: cx,
								top: cy,
								transform: 'translate(-50%, -50%) rotate(-6deg)',
								filter: bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : undefined,
							}}
						>
							<span
								style={{
									display: 'block',
									fontFamily: SANS,
									fontWeight: 800,
									fontStyle: 'italic',
									fontSize: r.fs,
									lineHeight: 1,
									letterSpacing: '-0.015em',
									color: '#FFFFFF',
									whiteSpace: 'nowrap',
									textShadow: '0 2px 14px rgba(80,110,200,0.4)',
								}}
							>
								{r.label}
							</span>
							{/* 倾斜复选框 */}
							<div
								style={{
									position: 'absolute',
									left: boxLeft,
									top: boxTop,
									width: r.boxW,
									height: r.boxH,
									border: '2.6px solid rgba(255,255,255,0.95)',
									borderRadius: 3,
									background: 'rgba(255,255,255,0.10)',
									transform: 'skewX(-20deg)',
									boxSizing: 'border-box',
								}}
							/>
							{/* 蓝勾：骑在框上方，稍倾斜 */}
							<svg
								width={chkW}
								height={chkH}
								viewBox="0 0 100 60"
								style={{position: 'absolute', left: chkLeft, top: chkTop, overflow: 'visible'}}
							>
								<path
									d="M4 30 L30 52 L96 4"
									fill="none"
									stroke={C.checkBlue}
									strokeWidth={sw}
									strokeLinecap="round"
									strokeLinejoin="round"
									pathLength={100}
									strokeDasharray={`${(Math.max(0, Math.min(1, p)) * 100).toFixed(1)} 100`}
								/>
							</svg>
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ============================================================
// S9 · f 748–792：1 YEAR + 玻璃小人书桌 + 地板亮线（v30.3：拱形肩 / 小头 / 地板线 918）
// ============================================================
export const S9: React.FC<{f: number}> = ({f}) => {
	if (f < 748 || f > 792) return null;
	const sceneOp = ramp(f, 748, 752);
	const tOut = ramp(f, 786, 791);
	const tIn = ramp(f, 747, 752.5);
	const tOp = tIn * (1 - tOut);
	const tSc = kf(f, [
		[748, 0.9],
		[752, 1.03],
		[758, 1.0],
	]);
	const tDx = kf(f, [
		[748, 20],
		[752, -22],
		[758, 0],
	]);
	const tDy = kf(f, [
		[748, 24],
		[752, 15],
		[758, 0],
	]);
	const tBl = kf(f, [
		[748, 5],
		[752, 2],
		[756, 0],
	]);
	const gOp = ramp(f, 756, 768) * (1 - tOut);
	const gDx = -96 * tOut;
	const gDy = 18 * (1 - ramp(f, 756, 768));
	return (
		<AbsoluteFill style={{opacity: sceneOp}}>
			<Background f={f} />
			{/* 1 YEAR：钢蓝 Impact，f748 大号半透明自右下浮入 → f760 定姿 (356,720) */}
			<div
				style={{
					position: 'absolute',
					left: 356 + tDx,
					top: 702 + tDy,
					transform: `translate(-50%, -50%) scale(${tSc})`,
					fontFamily: IMPACT,
					fontWeight: 400,
					fontSize: 250,
					lineHeight: 1,
					letterSpacing: '-0.005em',
					color: C.yearInk,
					whiteSpace: 'nowrap',
					opacity: tOp * 0.92,
					filter: tBl > 0.05 ? `blur(${tBl.toFixed(2)}px)` : undefined,
				}}
			>
				1 YEAR
			</div>

			{/* 地板亮线 + 地面 + 小人 + 玻璃书桌 */}
			<AbsoluteFill style={{opacity: gOp, transform: `translate(${gDx.toFixed(1)}px, ${gDy.toFixed(1)}px)`}}>
				<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
					<defs>
						<linearGradient id="s9floor" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
							<stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
						</linearGradient>
						<radialGradient id="s9shoulder" cx="0.40" cy="0.10" r="0.95">
							<stop offset="0%" stopColor="rgba(238,246,255,0.62)" />
							<stop offset="40%" stopColor="rgba(206,224,252,0.34)" />
							<stop offset="100%" stopColor="rgba(170,196,244,0.06)" />
						</radialGradient>
						<linearGradient id="s9desk" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="rgba(236,244,255,0.60)" />
							<stop offset="100%" stopColor="rgba(200,220,252,0.30)" />
						</linearGradient>
						<radialGradient id="s9head" cx="0.34" cy="0.28" r="0.9">
							<stop offset="0%" stopColor="#9CCEF0" />
							<stop offset="22%" stopColor="#6BA3CC" />
							<stop offset="50%" stopColor="#41719C" />
							<stop offset="82%" stopColor="#355C86" />
							<stop offset="100%" stopColor="#2E5178" />
						</radialGradient>
					</defs>
					<rect x={0} y={918} width={W} height={362} fill="url(#s9floor)" />
					<rect x={0} y={914} width={W} height={4} fill="rgba(242,246,255,0.9)" />

					{/* 肩部拱形（实测 x246..373、顶 y770、触地 916） */}
					<path
						d="M240 916 L240 834 C240 792 270 768 312 768 C354 768 384 792 384 834 L384 916 Z"
						fill="url(#s9shoulder)"
					/>
					{/* 白色斜板（笔记本屏幕）：实测 bbox (402,671)-(466,734) */}
					<polygon points="402,735 432,672 466,680 462,735" fill="#FFFFFF" />
					{/* 玻璃书桌 */}
					<rect x={330} y={736} width={180} height={180} fill="url(#s9desk)" />
					<line x1={330} y1={736} x2={330} y2={916} stroke="rgba(255,255,255,0.85)" strokeWidth={2.2} />
					<line x1={510} y1={736} x2={510} y2={916} stroke="rgba(255,255,255,0.5)" strokeWidth={2} />
					<line x1={330} y1={736} x2={510} y2={736} stroke="rgba(255,255,255,0.9)" strokeWidth={2.4} />
					{/* 玻璃头（实测 (325,718) r≈32，青蓝玻璃球 + 小深色眼点） */}
					<circle cx={324} cy={724} r={27} fill="url(#s9head)" stroke="rgba(255,255,255,0.66)" strokeWidth={1.8} />
					<circle cx={316} cy={720} r={2} fill="rgba(22,48,79,0.5)" />
					<circle cx={331} cy={720} r={2} fill="rgba(22,48,79,0.5)" />
				</svg>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ============================================================
// S10 · f 788–892：逐词切换（深蓝粗体 36px，居中 (360,650)）
// ============================================================
const S10_WORDS: Array<{text: string; a: number; b: number}> = [
	{text: 'can rewrite', a: 790, b: 809},
	{text: 'your', a: 811, b: 815.5},
	{text: 'entire', a: 817, b: 826.5},
	{text: 'future', a: 828.5, b: 841},
	{text: 'in this game', a: 843, b: 891.2},
];

export const S10: React.FC<{f: number}> = ({f}) => {
	if (f < 788 || f > 892) return null;
	const w = S10_WORDS.find((q) => f >= q.a - 0.6 && f <= q.b + 0.6);
	if (!w) return null;
	const isLast = w.text === 'in this game';
	const op = ramp(f, w.a - 0.6, w.a + 0.6) * (1 - ramp(f, w.b - 0.6, w.b + 0.6));
	const dyLast = isLast ? kf(f, [[884, 0], [891, -30]]) : 0;
	if (op <= 0.005) return null;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div
				style={{
					position: 'absolute',
					left: 360,
					top: 650 + dyLast,
					transform: 'translate(-50%, -50%)',
					fontFamily: SANS,
					fontWeight: 800,
					fontSize: 31,
					letterSpacing: '-0.012em',
					color: C.ink,
					whiteSpace: 'nowrap',
					opacity: op,
				}}
			>
				{w.text}
			</div>
		</AbsoluteFill>
	);
};

// ============================================================
// S11 · f 886–983：Share this post + 幽灵（v30.3：Share fs206 无压缩、幽灵抬升提亮）
// ============================================================
export const S11: React.FC<{f: number}> = ({f}) => {
	if (f < 886) return null;
	const sx = kf(f, [
		[886.5, 290],
		[889, 60],
		[891, 40],
		[895, 48],
		[900, 51],
		[906, 50],
	]);
	const sSc = kf(f, [
		[886.5, 1.26],
		[889, 1.06],
		[891.5, 1.0],
	]);
	const sBl = kf(f, [
		[886.5, 8],
		[889, 3],
		[891.5, 0],
	]);
	const sOp = ramp(f, 886.5, 888.5);
	const tpOp = ramp(f, 888, 891.5);
	const tpDy = lerp(8, 0, easeOut(ramp(f, 888, 893)));
	const gIn = easeOut(ramp(f, 889.5, 899));
	const gOp = ramp(f, 888.5, 893);
	const gDy = lerp(26, 0, gIn) + 2.5 * Math.sin((f - 899) * 0.055) * ramp(f, 899, 910);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{/* Share：Impact fs206，实测 bbox (50,452)-(509,640) */}
			<div
				style={{
					position: 'absolute',
					left: sx - 55,
					top: 448,
					transform: `scale(${sSc})`,
					transformOrigin: '18% 55%',
					opacity: sOp,
					filter: sBl > 0.05 ? `blur(${sBl.toFixed(2)}px)` : undefined,
				}}
			>
				<div
					style={{
						fontFamily: IMPACT,
						fontWeight: 400,
						fontSize: 206,
						lineHeight: 1,
						letterSpacing: '0em',
						color: C.shareInk,
						whiteSpace: 'nowrap',
					}}
				>
					Share
				</div>
			</div>

			{/* this post */}
			<div
				style={{
					position: 'absolute',
					left: 55,
					top: 640 + tpDy,
					fontFamily: SERIF,
					fontStyle: 'italic',
					fontWeight: 400,
					fontSize: 66,
					letterSpacing: '-0.02em',
					lineHeight: 1,
					color: C.shareInk,
					whiteSpace: 'nowrap',
					opacity: tpOp,
				}}
			>
				this post
			</div>

			{/* 幽灵 */}
			<svg
				width={W}
				height={H}
				viewBox={`0 0 ${W} ${H}`}
				style={{position: 'absolute', inset: 0, opacity: gOp, transform: `translateY(${gDy.toFixed(2)}px)`}}
			>
				<defs>
					<linearGradient id="s11body" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="rgba(240,247,255,0.94)" />
						<stop offset="26%" stopColor="rgba(222,236,255,0.80)" />
						<stop offset="55%" stopColor="rgba(200,222,252,0.55)" />
						<stop offset="82%" stopColor="rgba(186,210,250,0.24)" />
						<stop offset="100%" stopColor="rgba(184,208,248,0)" />
					</linearGradient>
					<radialGradient id="s11head" cx="0.38" cy="0.28" r="0.85">
						<stop offset="0%" stopColor="#EAF4FF" />
						<stop offset="26%" stopColor="#A8C8EE" />
						<stop offset="55%" stopColor="#6E9AD4" />
						<stop offset="80%" stopColor="#517FC0" />
						<stop offset="100%" stopColor="#C6E0FB" />
					</radialGradient>
					<radialGradient id="s11glow" cx="0.5" cy="0.5" r="0.5">
						<stop offset="0%" stopColor="rgba(160,200,255,0.40)" />
						<stop offset="60%" stopColor="rgba(140,185,255,0.16)" />
						<stop offset="100%" stopColor="rgba(140,185,255,0)" />
					</radialGradient>
				</defs>
				{/* 头顶光晕 */}
				<circle cx={536} cy={632} r={66} fill="url(#s11glow)" />
				{/* 身体：窄拱顶（顶 y≈668），底部渐隐 */}
				<path
					d="M424 930 L424 800 C424 726 470 676 532 670 C598 676 642 726 642 800 L642 930 Z"
					fill="url(#s11body)"
				/>
				{/* 头 */}
				<circle cx={536} cy={632} r={44} fill="url(#s11head)" stroke="rgba(240,248,255,0.92)" strokeWidth={2.4} />
				<circle cx={526} cy={628} r={2.3} fill="rgba(27,59,99,0.85)" />
				<circle cx={546} cy={628} r={2.3} fill="rgba(27,59,99,0.85)" />
				{/* 嘴：细白弧（海鸥形） */}
				<path
					d="M436 824 C452 812 466 807 475 807 C484 807 498 812 512 821 C496 817 486 816 475 820 C463 817 450 818 436 824 Z"
					fill="#FFFFFF"
				/>
				{/* 右侧小圆环：实测 f950 中心 (664.5,817.5) */}
				<circle cx={664} cy={818} r={13} fill="rgba(120,158,220,0.35)" stroke="rgba(208,226,255,0.78)" strokeWidth={2.6} />
			</svg>
		</AbsoluteFill>
	);
};