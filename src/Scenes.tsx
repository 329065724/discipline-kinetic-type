import React from 'react';
import {interpolate, spring} from 'remotion';
import {C, SANS, SERIF, IMPACT, W, H, ramp, lerp, easeOut, easeInOut, SC} from './theme';

// 内容层（可整体替换；动效骨架在下方各场景的数值里）
export const CONTENT = {
	lineLabel: 'Extreme discipline',
	waveLabel: 'Casual Trying',
	bigNum: '40.256',
	bigNumSub: 'Expectation',
	percent: '35%',
	calendarBrand: 'Calendar',
	years: [2019, 2020, 2021, 2022, 2023, 2024],
	pills: ['Same Habits', 'Same Emotions', 'same lack\nof structure'],
	changesTop: 'Everything',
	changesBig: 'Changes',
	chartLabels: ['Invested', 'Withdrawn'],
	tasks: ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'],
	yearText: '1 YEAR',
	beatLines: ['can rewrite', 'entire', 'future', 'in this game'],
	shareTop: 'Share',
	shareSub: 'this post',
};

const A = (_p = 0): React.CSSProperties => ({position: 'absolute'});

export const Background: React.FC<{f: number}> = ({f}) => {
	const haloX = lerp(300, 160, ramp(f, 0, 983));
	return (
		<div
			style={{
				...A(),
				inset: 0,
				background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgMid} 45%, ${C.bgBottom} 100%)`,
			}}
		>
			<div
				style={{
					...A(),
					left: haloX - 450,
					top: -220,
					width: 900,
					height: 800,
					background: `radial-gradient(closest-side, ${C.halo}, rgba(246,250,255,0))`,
				}}
			/>
		</div>
	);
};

// 入场擦拭转场：新场景按 -45° 对角线从右下揭示（空间分割，非整帧淡化），灰条带沿边界扫过
export const WipeIn: React.FC<{f: number; start: number; children?: React.ReactNode}> = ({f, start, children}) => {
	const p = ramp(f, start, start + 13);
	if (p <= 0) return null;
	const eo = 1 - Math.pow(1 - p, 1.6);
	const k = lerp(2200, -700, eo); // 边界线 x+y=k
	const clip =
		p >= 1
			? undefined
			: `polygon(0% ${(k / 12.8).toFixed(1)}%, 100% ${((k - 720) / 12.8).toFixed(1)}%, 100% 100%, 0% 100%)`;
	return (
		<>
			<div style={{...A(), inset: 0, clipPath: clip}}>{children}</div>
			{p < 1 && (
				<div style={{...A(), inset: 0, overflow: 'hidden'}}>
					{[
						{off: 0, h: 56, o: 0.5},
						{off: 70, h: 46, o: 0.35},
						{off: 132, h: 40, o: 0.24},
						{off: 198, h: 34, o: 0.15},
					].map((b, j) => (
						<div
							key={j}
							style={{
								...A(),
								left: 360,
								top: k + b.off - 360,
								width: 2200,
								height: b.h,
								transform: 'translate(-50%, -50%) rotate(-45deg)',
								background: `rgba(150,165,190,${b.o})`,
								filter: 'blur(2px)',
							}}
						/>
					))}
				</div>
			)}
		</>
	);
};

// S1 0–152：斜线+端点球（相机推近左移）+ 碎波漂移 + 40.256 下沉 + 35%
export const S1: React.FC<{f: number}> = ({f}) => {
	if (f >= SC.s1[1]) return null;
	const s = 1 + 0.5 * easeInOut(ramp(f, 0, 150));
	const Tx = -245 * ramp(f, 30, 95);
	const Ty = -116 * ramp(f, 30, 95);
	const heroFade = 1 - ramp(f, 100, 114);
	const heroDrift = ramp(f, 95, 115);
	const numK = Math.min(f, 30);
	const numLeft = 55 + 0.7 * numK - 5.5 * Math.max(0, f - 30);
	const numTop = 1145 - 0.8 * numK + 1.4 * Math.max(0, f - 30);
	const numOp = ramp(f, 0, 12) * (1 - ramp(f, 92, 118));
	const waveAmp = lerp(38, 30, ramp(f, 30, 100));
	const waveY = lerp(700, 635, ramp(f, 30, 100));
	const waveTx = 420 - 7.5 * (f - 12);
	const waveOp = ramp(f, 12, 26);
	const lblX = interpolate(
		f,
		[62, 76, 88, 96, 112, 132, 148],
		[900, 620, 480, 345, 160, 60, -140],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);
	const lblOp = ramp(f, 62, 72) * (1 - ramp(f, 126, 148));
	return (
		<div style={{...A(), inset: 0}}>
			{/* 相机组：线条 + 端点球 + 标签 */}
			<div
				style={{
					...A(),
					inset: 0,
					opacity: heroFade,
					transform: `translate(${-60 * heroDrift}px, ${-50 * heroDrift}px)`,
				}}
			>
				<div
					style={{
						...A(),
						inset: 0,
						transform: `translate(${Tx}px, ${Ty}px) scale(${s})`,
						transformOrigin: '360px 640px',
					}}
				>
					<svg viewBox={`0 0 ${W} ${H}`} style={A()}>
						<line x1={0} y1={800} x2={345} y2={490} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
					</svg>
					<div
						style={{
							...A(),
							left: 323,
							top: 468,
							width: 44,
							height: 44,
							borderRadius: '50%',
							background: 'linear-gradient(100deg, rgba(232,238,248,0.95) 0%, rgba(120,146,196,0.85) 12%, #16295A 30%, #0A1638 60%, #060D20 100%)',
						}}
					/>
					<div
						style={{
							...A(),
							left: 195,
							top: 378,
							fontFamily: SANS,
							fontWeight: 800,
							fontSize: 44,
							letterSpacing: -1,
							color: C.ink,
							whiteSpace: 'nowrap',
							transform: 'rotate(-4deg)',
							transformOrigin: '0 100%',
						}}
					>
						{CONTENT.lineLabel}
					</div>
				</div>
			</div>
			{/* 碎波线（屏幕层自漂移） */}
			<svg viewBox={`0 0 ${W} ${H}`} style={{...A(), inset: 0, opacity: waveOp}}>
				<g transform={`translate(${waveTx} 0)`}>
					<path
						d={Array.from({length: 136}, (_, i) => {
							const x = -200 + i * 14;
							const y =
								waveY +
								waveAmp *
									(0.55 * Math.sin((x / 210) * Math.PI * 2) +
										0.18 * Math.sin((x / 97) * Math.PI * 2 + 1.3) +
										0.08 * Math.sin((x / 53) * Math.PI * 2 + 4.1));
							return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
						}).join(' ')}
						fill="none"
						stroke="rgba(255,255,255,0.75)"
						strokeWidth={3.5}
						strokeLinecap="round"
					/>
				</g>
			</svg>
			<div
				style={{
					...A(),
					left: lblX,
					top: 562,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 38,
					color: C.white,
					whiteSpace: 'nowrap',
					opacity: lblOp,
				}}
			>
				{CONTENT.waveLabel}
			</div>
			{/* 40.256 大数字（下沉淡出） */}
			<div
				style={{
					...A(),
					left: numLeft,
					top: numTop,
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 112,
					letterSpacing: -5,
					color: C.white,
					opacity: 0.32 * numOp,
					filter: 'blur(2.5px)',
					whiteSpace: 'nowrap',
				}}
			>
				{CONTENT.bigNum}
			</div>
			<div
				style={{
					...A(),
					left: numLeft + 20,
					top: numTop + 132,
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 30,
					color: C.white,
					opacity: 0.4 * numOp,
					whiteSpace: 'nowrap',
				}}
			>
				{CONTENT.bigNumSub}
			</div>
			{/* 35% 尾段浮现 */}
			<div
				style={{
					...A(),
					left: 440,
					top: 1102,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 55,
					color: C.white,
					opacity: 0.18 * ramp(f, 98, 112) * (1 - ramp(f, 140, 152)),
				}}
			>
				{CONTENT.percent}
			</div>
		</div>
	);
};

// S2 146–252：日历卡 335x320@(183,475)，翻年点 f170/181/193/204/212（白页快落卡头→左上飞离），f228 折叠退场
const CAL_FLIPS = [170, 181, 193, 204, 212];

export const S2: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s2[0] || f >= SC.s2[1]) return null;
	const enter = spring({frame: Math.max(0, f - 146), fps: 30, config: {damping: 15, stiffness: 110}});
	let idx = 0;
	for (let i = 0; i < CAL_FLIPS.length; i++) {
		if (f >= CAL_FLIPS[i]) idx = i + 1;
	}
	const fold = ramp(f, 226, 246);
	const out = 1 - ramp(f, 240, 252);
	const push = easeOut(ramp(f, 158, 192));
	const s = 1 + 0.15 * push;
	const Tx = -38 * push;
	const Ty = 32 * push;
	return (
		<div
			style={{
				...A(),
				inset: 0,
				transform: `translate(${Tx}px, ${Ty}px) scale(${s})`,
				transformOrigin: '360px 640px',
			}}
		>
			{/* 翻页白页：从左上角落下盖住卡头，翻年瞬间向左上飞离（rotateX 展平/张开） */}
			{CAL_FLIPS.map((t) => {
				const a = f - (t - 7);
				if (a < 0 || a > 11) return null;
				const fall = Math.min(1, a / 4);
				const exit = Math.max(0, Math.min(1, (a - 4.5) / 4));
				const x = lerp(-60, 150, easeOut(fall)) - 190 * easeOut(exit);
				const y = lerp(-40, 250, easeOut(fall)) - 310 * easeOut(exit);
				const rot = lerp(-30, -7, easeOut(fall)) - 21 * easeOut(exit);
				const rx = lerp(50, 74, easeOut(fall)) - 54 * easeOut(exit);
				const sc = lerp(0.9, 1, easeOut(fall));
				const op = 1 - ramp(f, t + 3.5, t + 5);
				if (op <= 0) return null;
				return (
					<div
						key={t}
						style={{
							...A(),
							left: x,
							top: y,
							width: 380,
							height: 290,
							borderRadius: 10,
							background: 'linear-gradient(180deg, #FAFCFF 0%, #E9EFF8 72%, #DDE6F2 88%)',
							border: '1px solid rgba(130,150,180,0.5)',
							transform: `perspective(1000px) rotate(${rot}deg) rotateX(${rx}deg) scale(${sc})`,
							transformOrigin: '50% 100%',
							opacity: op,
							filter: `blur(${lerp(2.5, 0.8, easeOut(fall)) + 2.2 * easeOut(exit)}px)`,
							boxShadow: '0 14px 24px rgba(10,20,60,0.18)',
							paddingTop: 32,
							paddingLeft: 46,
						}}
					>
						{Array.from({length: 4}, (_, i) => (
							<div key={i} style={{width: 268, height: 3.5, background: 'rgba(150,170,205,0.55)', borderRadius: 2, marginBottom: 28}} />
						))}
						<div style={{...A(), left: 0, right: 0, bottom: 0, height: 82, background: 'linear-gradient(180deg, #AAB9D0, #7C90AC)'}} />
					</div>
				);
			})}
			<div
				style={{
					...A(),
					left: 183,
					top: 475,
					width: 335,
					height: 320,
					transform: `scale(${lerp(1.5, 1, enter)}) perspective(1200px) rotateY(-7deg) rotateX(3deg) rotate(-2.5deg) scaleY(${1 - 0.7 * fold}) translateY(${36 * fold}px)`,
					opacity: enter * out,
					filter: `blur(${lerp(10, 0, enter) + 6 * fold}px)`,
				}}
			>
				{/* 右倾深色叠页（仅折叠段可见） */}
				{fold > 0 && (
					<>
						<div style={{...A(), left: 10, top: 6, width: 330, height: 315, background: '#16244E', borderRadius: 12, transform: 'rotate(7deg)', opacity: 0.95 * fold}} />
						<div style={{...A(), left: 18, top: 12, width: 330, height: 315, background: '#0E1A3C', borderRadius: 12, transform: 'rotate(13deg)', opacity: 0.9 * fold}} />
					</>
				)}
				{/* 蓝色装订环 */}
				<div style={{...A(), left: 28, top: -10, width: 12, height: 26, borderRadius: 6, border: '4px solid #2E4066'}} />
				<div style={{...A(), left: 272, top: -10, width: 12, height: 26, borderRadius: 6, border: '4px solid #2E4066'}} />
				{/* 卡体 */}
				<div style={{...A(), inset: 0, borderRadius: 14, overflow: 'hidden', boxShadow: '0 34px 70px rgba(12,26,70,0.45)'}}>
					<div
						style={{
							height: 66,
							background: 'linear-gradient(180deg, #F4F7FC 0%, #D9E3F4 70%, #C3D2EC 100%)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: SANS,
							fontWeight: 700,
							fontSize: 22,
							color: '#1B2A52',
							opacity: 1 - ramp(f, 226, 232),
						}}
					>
						{CONTENT.calendarBrand}
					</div>
					<div
						style={{
							height: 254,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							background: 'linear-gradient(180deg, #0C1533, #05070F)',
							fontFamily: SANS,
							fontWeight: 800,
							fontSize: 104,
							letterSpacing: -3,
							color: C.white,
							opacity: 1 - ramp(f, 226, 232),
						}}
					>
						{CONTENT.years[idx]}
					</div>
				</div>
			</div>
			{/* 折叠时飞出的白页 */}
			{f >= 230 && f < 252 && (
				<div
					style={{
						...A(),
						left: lerp(183, 40, ramp(f, 230, 248)),
						top: lerp(300, -140, ramp(f, 230, 248)),
						width: 340,
						height: 290,
						borderRadius: 12,
						background: 'linear-gradient(180deg, #F8FAFE 0%, #E6EDF8 76%, #A9BBD4 100%)',
						border: '1px solid rgba(120,140,170,0.5)',
						transform: `rotate(${lerp(-4, -20, ramp(f, 230, 248))}deg)`,
						opacity: ramp(f, 230, 236) * (1 - ramp(f, 244, 250)),
						filter: 'blur(2.5px)',
						paddingTop: 30,
						paddingLeft: 40,
					}}
				>
					{Array.from({length: 4}, (_, i) => (
						<div key={i} style={{width: 240, height: 12, background: 'rgba(150,170,210,0.4)', borderRadius: 3, marginBottom: 30}} />
					))}
					<div style={{...A(), left: 0, right: 0, bottom: 0, height: 84, background: 'linear-gradient(180deg, #B7C4D8, #97A9C4)'}} />
				</div>
			)}
		</div>
	);
};

// S3 248–376：三黑卡右滑入（f250/266/282），f300-368 相机推近 1→1.22
export const S3: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s3[0] || f >= SC.s3[1]) return null;
	const push = 1 + 0.22 * easeInOut(ramp(f, 300, 368));
	const exit = ramp(f, 364, 376);
	const items = [
		{f0: 250, left: 128, top: 425, w: 442, h: 170, size: 40, rot: 4},
		{f0: 266, left: 95, top: 620, w: 505, h: 195, size: 44, rot: 3},
		{f0: 282, left: 38, top: 900, w: 625, h: 220, size: 44, rot: 3.5},
	];
	return (
		<div
			style={{
				...A(),
				inset: 0,
				transform: `scale(${push}) translate(${-40 * exit}px, ${-30 * exit}px)`,
				transformOrigin: '360px 640px',
				opacity: 1 - exit,
				filter: `blur(${8 * exit}px)`,
			}}
		>
			{items.map((it, i) => {
				const p = easeOut(ramp(f, it.f0, it.f0 + 12));
				return (
					<div
						key={i}
						style={{
							...A(),
							left: it.left,
							top: it.top,
							width: it.w,
							height: it.h,
							background: 'linear-gradient(100deg, #05060F 0%, #05060F 55%, #1B2470 80%, #5560D6 96%)',
							borderRadius: 26,
							transform: `translate(${(1 - p) * 420}px, ${(1 - p) * 40}px) rotate(${it.rot}deg)`,
							opacity: p,
							filter: p < 1 ? `blur(${14 * (1 - p)}px)` : undefined,
							boxShadow: '0 30px 60px rgba(4,10,34,0.4)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							textAlign: 'center',
							color: C.white,
							fontFamily: SANS,
							fontWeight: 700,
							fontSize: it.size,
							lineHeight: 1.2,
							whiteSpace: 'pre-line',
						}}
					>
						{CONTENT.pills[i]}
					</div>
				);
			})}
		</div>
	);
};

// S4 368–540：星球（SVG 椭圆，顶缘 660）+ 金属笔尖下探 + 黑珠贴球面变白珠
const TIP_STOPS_F = [368, 376, 400, 415, 430, 460, 490, 528];
const TIP_STOPS_Y = [-80, 440, 480, 560, 635, 780, 855, 808];

export const S4: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s4[0] || f >= SC.s4[1]) return null;
	const rise = 1 - easeOut(ramp(f, 368, 380));
	const domeTop = lerp(900, 685, 1 - rise);
	const tipY = interpolate(f, TIP_STOPS_F, TIP_STOPS_Y, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const w = Math.min(320, 290 + 0.5 * Math.max(0, f - 400));
	const penOp = ramp(f, 369, 374);
	const darkBall = 1 - ramp(f, 444, 452);
	const pearlP = ramp(f, 446, 454);
	const ballY = Math.min(tipY + 50, 662);
	const pearlY = interpolate(f, [448, 460, 490, 528], [672, 830, 885, 878], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const fade = 1 - ramp(f, 529, 535);
	const streaks = ramp(f, 364, 372) * (1 - ramp(f, 372, 382));
	const xL = 360 - w / 2;
	const xR = 360 + w / 2;
	const dTop = domeTop;
	return (
		<div style={{...A(), inset: 0, opacity: fade}}>
			{/* S3 退场斜向拖影 */}
			{streaks > 0 && (
				<div style={{...A(), inset: 0, overflow: 'hidden', opacity: streaks}}>
					{[0, 1, 2].map((k) => (
						<div
							key={k}
							style={{
								...A(),
								left: -300 + k * 160,
								width: 1500,
								height: 60 - k * 12,
								top: 320 + k * 240,
								transform: 'rotate(-35deg)',
								background: `rgba(205,218,238,${0.5 - k * 0.14})`,
								filter: 'blur(4px)',
							}}
						/>
					))}
				</div>
			)}
			{/* 星球 */}
			<svg viewBox={`0 0 ${W} ${H}`} style={A()}>
				<defs>
					<radialGradient id="domeG" gradientUnits="userSpaceOnUse" cx={360} cy={dTop} r={1400}>
						<stop offset="0%" stopColor="#1A2E6E" />
						<stop offset="8%" stopColor="#12224E" />
						<stop offset="30%" stopColor="#0A1638" />
						<stop offset="70%" stopColor="#040918" />
					</radialGradient>
					<radialGradient id="inkBallG" cx="0.35" cy="0.4" r="0.9">
						<stop offset="0%" stopColor="#2E5298" />
						<stop offset="55%" stopColor="#0A1638" />
						<stop offset="100%" stopColor="#071028" />
					</radialGradient>
					<radialGradient id="pearlG" cx="0.38" cy="0.3" r="0.95">
						<stop offset="0%" stopColor="#FFFFFF" />
						<stop offset="40%" stopColor="#F0FBFA" />
						<stop offset="78%" stopColor="#A8DCE4" />
						<stop offset="100%" stopColor="#8CC8DC" />
					</radialGradient>
					<clipPath id="rimClip">
						<rect x={0} y={dTop - 8} width={720} height={50} />
					</clipPath>
				</defs>
				<ellipse cx={360} cy={dTop + 1730} rx={1580} ry={1730} fill="url(#domeG)" />
				<ellipse
					cx={360}
					cy={dTop + 1730}
					rx={1580}
					ry={1730}
					fill="none"
					stroke="rgba(110,150,225,0.3)"
					strokeWidth={12}
					clipPath="url(#rimClip)"
				/>
			</svg>
			{/* 钢笔尖 + 珠 */}
			<svg viewBox={`0 0 ${W} ${H}`} style={{...A(), opacity: penOp}}>
				<defs>
					<linearGradient id="penBody" x1="0" y1="0" x2="1" y2="0">
						<stop offset="0%" stopColor="#0A1738" />
						<stop offset="32%" stopColor="#182E62" />
						<stop offset="46%" stopColor="#2E5298" />
						<stop offset="50%" stopColor="#5E82C8" />
						<stop offset="54%" stopColor="#182E62" />
						<stop offset="76%" stopColor="#0F2048" />
						<stop offset="100%" stopColor="#0A1738" />
					</linearGradient>
				</defs>
				<path
					d={`M ${xL},${tipY - 1300} C ${xL},${tipY - 700} ${xL + 10},${tipY - 320} 360,${tipY} C ${xR - 10},${tipY - 320} ${xR},${tipY - 700} ${xR},${tipY - 1300} Z`}
					fill="url(#penBody)"
				/>
				<path
					d={`M 300,${tipY - 1300} C 296,${tipY - 700} 322,${tipY - 320} 360,${tipY} C 330,${tipY - 330} 366,${tipY - 700} 380,${tipY - 1300} Z`}
					fill="#7FA0E0"
					opacity={0.9}
				/>
				<line x1={322} y1={tipY - 150} x2={360} y2={tipY} stroke="rgba(255,255,255,0.55)" strokeWidth={1.8} />
				<line x1={397} y1={tipY - 150} x2={360} y2={tipY} stroke="rgba(255,255,255,0.55)" strokeWidth={1.8} />
				{darkBall > 0 && <circle cx={360} cy={ballY} r={20} fill="url(#inkBallG)" opacity={darkBall} />}
				{pearlP > 0 && (
					<circle cx={360} cy={pearlY} r={27 * pearlP} fill="url(#pearlG)" opacity={pearlP} />
				)}
			</svg>
		</div>
	);
};

// S5 484–538：Everything + Changes（球面下方，f522-530 退场）
export const S5: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s5[0] || f >= SC.s5[1]) return null;
	const topA = ramp(f, 486, 494);
	const bigA = ramp(f, 484, 496);
	const out = 1 - ramp(f, 529, 537);
	return (
		<div style={{...A(), inset: 0, opacity: out}}>
			<div
				style={{
					...A(),
					left: 0,
					top: 985,
					width: W,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 30,
					color: '#F6F9FF',
					opacity: 0.92 * topA,
				}}
			>
				{CONTENT.changesTop}
			</div>
			<div
				style={{
					...A(),
					left: 0,
					top: 1020,
					width: W,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 800,
					fontSize: 104,
					letterSpacing: -2,
					color: '#F6F9FF',
					opacity: bigA,
					filter: `blur(${10 * (1 - bigA)}px)`,
				}}
			>
				{CONTENT.changesBig}
			</div>
		</div>
	);
};

// S6 529–642：阶梯折线（f532-558 画完）+ Invested/Withdrawn 分层漂移 + 大数字早退
const LINE_PTS: Array<[number, number]> = [
	[0, 875],
	[60, 860],
	[95, 795],
	[130, 800],
	[185, 770],
	[240, 690],
	[300, 668],
	[345, 665],
	[390, 580],
	[430, 585],
	[490, 555],
	[520, 470],
	[555, 478],
	[580, 480],
	[625, 470],
	[690, 385],
];

export const S6: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s6[0] || f >= SC.s6[1]) return null;
	const sceneA = ramp(f, 529, 535);
	const draw = easeOut(ramp(f, 535, 559));
	const dropY = interpolate(f, [536, 560, 608, 624], [-70, 0, 90, 125], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const zoom = lerp(1.03, 1.0, easeInOut(ramp(f, 536, 600)));
	const wx = interpolate(f, [536, 560, 608, 624], [665, 647, 445, 400], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const wy = interpolate(f, [536, 560, 608, 624], [130, 265, 540, 562], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const numExit = ramp(f, 542, 566);
	const ix = interpolate(f, [536, 560, 576], [195, 90, -30], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const iy = interpolate(f, [536, 560, 576], [500, 610, 655], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const invA = (1 - ramp(f, 562, 576)) * ramp(f, 529, 533);
	const inOp = ramp(f, 529, 533);
	const d = LINE_PTS.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
	return (
		<div style={{...A(), inset: 0, opacity: sceneA}}>
			<div style={{...A(), inset: 0, transform: `scale(${zoom})`, transformOrigin: '360px 640px'}}>
				{/* 大数字 + Expectation（快速下滑淡出） */}
				<div
					style={{
						...A(),
						left: 30,
						top: 925 + 280 * numExit,
						fontFamily: SANS,
						fontWeight: 700,
						fontSize: 118,
						letterSpacing: -5,
						color: C.white,
						opacity: 0.45 * inOp * (1 - numExit),
						filter: `blur(${4 + 3 * numExit}px)`,
						whiteSpace: 'nowrap',
					}}
				>
					{CONTENT.bigNum}
				</div>
				<div
					style={{
						...A(),
						left: 35,
						top: 1102 + 170 * numExit,
						fontFamily: SANS,
						fontWeight: 600,
						fontSize: 30,
						color: C.white,
						opacity: 0.38 * inOp * (1 - numExit),
					}}
				>
					{CONTENT.bigNumSub}
				</div>
				{/* Invested + L 括号（左下漂移淡出） */}
				<div style={{...A(), left: ix, top: iy, opacity: invA}}>
					<div style={{fontFamily: SANS, fontWeight: 600, fontSize: 20, color: C.navy, whiteSpace: 'nowrap'}}>
						{CONTENT.chartLabels[0]}
					</div>
					<svg viewBox="0 0 100 100" style={{...A(), left: 3, top: 30, width: 100, height: 100, overflow: 'visible'}}>
						<path d="M 52 0 L 52 42 L 32 42" fill="none" stroke={C.navy} strokeWidth={2.5} />
					</svg>
				</div>
				{/* 阶梯折线（容器下漂 + 左→右画完） */}
				<div style={{...A(), inset: 0, transform: `translateY(${dropY}px)`}}>
					<svg
						viewBox={`0 0 ${W} ${H}`}
						style={{...A(), clipPath: `inset(0 ${100 - draw * 100}% 0 0)`}}
					>
						<path d={d} fill="none" stroke="rgba(255,255,255,0.93)" strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round" />
					</svg>
				</div>
				{/* Withdrawn（分层视差漂移，-6°） */}
				<div
					style={{
						...A(),
						left: wx - 55,
						top: wy - 20,
						fontFamily: SANS,
						fontWeight: 600,
						fontSize: 25,
						color: C.navy,
						whiteSpace: 'nowrap',
						opacity: inOp * (1 - ramp(f, 622, 634)),
						transform: 'rotate(-6deg)',
					}}
				>
					{CONTENT.chartLabels[1]}
				</div>
			</div>
		</div>
	);
};

// S7 628–708：黑场玻璃头剪影（340,630 r57）+ 弓身，缓慢呼吸
export const S7: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s7[0] || f >= SC.s7[1]) return null;
	const bob = 5 * Math.sin((f - 640) / 16);
	return (
		<div style={{...A(), inset: 0, background: C.blackStage}}>
			<div style={{...A(), inset: 0, transform: `translateY(${bob}px)`}}>
				{/* 弓身 */}
				<div
					style={{
						...A(),
						left: 185,
						top: 700,
						width: 310,
						height: 380,
						borderRadius: '155px 155px 0 0',
						background: 'linear-gradient(190deg, rgba(88,120,205,0.85) 0%, rgba(52,80,160,0.6) 22%, rgba(20,32,70,0.35) 55%, rgba(0,0,0,0) 88%)',
					}}
				/>
				{/* 玻璃头 */}
				<div
					style={{
						...A(),
						left: 283,
						top: 573,
						width: 114,
						height: 114,
						borderRadius: '50%',
						overflow: 'hidden',
						border: '1.5px solid rgba(190,215,245,0.6)',
						background: 'radial-gradient(circle at 42% 30%, rgba(6,10,22,0.95) 0%, rgba(10,18,40,0.82) 52%, rgba(38,66,135,0.55) 84%, rgba(96,148,226,0.65) 97%)',
						boxShadow: '0 16px 36px rgba(90,140,230,0.35)',
					}}
				>
					<div
						style={{
							...A(),
							inset: 0,
							background: 'linear-gradient(215deg, rgba(0,0,0,0) 62%, rgba(120,170,240,0.55) 88%, rgba(0,0,0,0) 99%)',
						}}
					/>
					<div
						style={{
							...A(),
							inset: -6,
							borderRadius: '50%',
							border: '4px solid rgba(0,0,0,0)',
							borderBottomColor: 'rgba(185,215,252,0.95)',
							borderLeftColor: 'rgba(160,195,245,0.6)',
							filter: 'blur(3px)',
							transform: 'rotate(24deg)',
						}}
					/>
				</div>
			</div>
		</div>
	);
};

// S8 701–762：玻璃面板 + 任务行按实测屏幕坐标独立排布（各行 -8°）
const ROWS = [
	{boxX: 110, boxY: 578, bs: 68, tx: 245, ts: 62, blur: 1.5},
	{boxX: 62, boxY: 685, bs: 66, tx: 222, ts: 66, blur: 2.5},
	{boxX: 0, boxY: 795, bs: 88, tx: 195, ts: 88, blur: 4.5},
	{boxX: 78, boxY: 952, bs: 85, tx: 175, ts: 105, blur: 6.5},
	{boxX: 30, boxY: 1420, bs: 100, tx: 160, ts: 135, blur: 9},
];

export const S8: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s8[0] || f >= SC.s8[1]) return null;
	const enter = easeOut(ramp(f, 700, 726));
	const exit = ramp(f, 748, 764);
	const checked = (i: number) => (i === 0 || i === 1 ? 1 : i === 2 ? ramp(f, 734, 744) : 0);
	const drift = easeInOut(ramp(f, 704, 758));
	return (
		<div
			style={{
				...A(),
				inset: 0,
				opacity: 1 - exit,
				filter: `blur(${6 * exit}px)`,
				transform: `translate(${400 * (1 - enter) - 10 * drift}px, ${200 * (1 - enter) - 70 * drift}px) scale(${1 + 0.04 * drift})`,
				transformOrigin: '360px 640px',
			}}
		>
			{/* 不透明浅蓝底（防止下层黑场透过玻璃面板显灰） */}
			<div style={{...A(), inset: 0, background: 'linear-gradient(165deg, #DCE8FA 0%, #BDD0EE 55%, #A3BAE2 100%)'}} />
			{/* 玻璃面板 */}
			<div
				style={{
					...A(),
					left: -180,
					top: 470,
					width: 1100,
					height: 1000,
					background: 'linear-gradient(160deg, rgba(214,230,250,0.55) 0%, rgba(160,190,235,0.30) 60%, rgba(130,165,225,0.40) 100%)',
					borderRadius: 30,
					transform: 'rotate(-12deg)',
					boxShadow: '0 40px 80px rgba(20,40,90,0.35)',
				}}
			/>
			{/* 任务行 */}
			{ROWS.map((r, i) => {
				const chk = checked(i);
				return (
					<div
						key={CONTENT.tasks[i]}
						style={{
							...A(),
							left: r.boxX,
							top: r.boxY - r.bs / 2 - 8,
							display: 'flex',
							alignItems: 'center',
							transform: 'rotate(-8deg)',
							filter: `blur(${r.blur + 22 * (1 - enter)}px)`,
						}}
					>
						<div
							style={{
								width: r.bs,
								height: r.bs,
								borderRadius: 14,
								border: '3.5px solid rgba(255,255,255,0.9)',
								position: 'relative',
								flexShrink: 0,
							}}
						>
							{chk > 0 && (
								<svg viewBox="0 0 100 100" style={{...A(), inset: 0, width: '100%', height: '100%'}}>
									<path
										d="M 20 55 L 42 78 L 82 24"
										fill="none"
										stroke="rgba(255,255,255,0.95)"
										strokeWidth={11}
										strokeLinecap="round"
										strokeLinejoin="round"
										pathLength={1}
										strokeDasharray={1}
										strokeDashoffset={1 - chk}
									/>
									<path
										d="M 20 55 L 42 78 L 82 24"
										fill="none"
										stroke={C.checkBlue}
										strokeWidth={7}
										strokeLinecap="round"
										strokeLinejoin="round"
										pathLength={1}
										strokeDasharray={1}
										strokeDashoffset={1 - chk}
									/>
								</svg>
							)}
						</div>
						<span
							style={{
								fontFamily: SANS,
								fontWeight: 800,
								fontSize: r.ts, marginLeft: r.tx - r.boxX - r.bs,
								color: 'rgba(255,255,255,0.95)',
								textShadow: '0 2px 10px rgba(30,55,120,0.3)',
								whiteSpace: 'nowrap',
							}}
						>
							{CONTENT.tasks[i]}
						</span>
					</div>
				);
			})}
		</div>
	);
};

// S9 746–794：1 YEAR（Impact 255px 钢蓝，文字先入并从 1.08 缓退）+ 玻璃地板(915) + 拱罩 + 笔记本 + 小球（晚 10 帧入场）
export const S9: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s9[0] || f >= SC.s9[1]) return null;
	const zoom = 1 + 0.08 * (1 - easeInOut(ramp(f, 750, 770)));
	const textA = ramp(f, 744, 755) * (1 - ramp(f, 786, 796));
	const sceneA = ramp(f, 754, 768) * (1 - ramp(f, 786, 796));
	return (
		<div style={{...A(), inset: 0, transform: `scale(${zoom})`, transformOrigin: '360px 640px'}}>
			<div
				style={{
					...A(),
					left: 55,
					top: 590,
					fontFamily: IMPACT,
					fontWeight: 400,
					fontSize: 255,
					letterSpacing: -6,
					color: C.yearInk,
					lineHeight: 1,
					whiteSpace: 'nowrap',
					opacity: textA,
				}}
			>
				{CONTENT.yearText}
			</div>
			<div style={{...A(), inset: 0, opacity: sceneA}}>
			{/* 地板 */}
			<div style={{...A(), left: 0, top: 915, width: W, height: 365, background: 'linear-gradient(180deg, rgba(240,247,253,0.75), rgba(185,208,240,0.45))'}}>
				<div style={{...A(), left: 0, top: 0, width: W, height: 3, background: 'rgba(255,255,255,0.9)'}} />
			</div>
			{/* 拱罩 */}
			<div
				style={{
					...A(),
					left: 240,
					top: 778,
					width: 250,
					height: 137,
					borderRadius: '125px 125px 0 0',
					background: 'rgba(228,240,252,0.42)',
					border: '1px solid rgba(255,255,255,0.5)',
				}}
			/>
			{/* 笔记本 */}
			<div style={{...A(), left: 413, top: 670, width: 65, height: 75, borderRadius: 5, background: 'rgba(255,255,255,0.9)', transform: 'rotate(3deg)'}} />
			<div
				style={{
					...A(),
					left: 368,
					top: 748,
					width: 150,
					height: 167,
					borderRadius: 4,
					background: 'linear-gradient(180deg, rgba(255,255,255,0.55), rgba(200,220,245,0.25))',
					transform: 'skewX(-10deg)',
				}}
			/>
			{/* 小球（两眼点） */}
			<div
				style={{
					...A(),
					left: 295,
					top: 690,
					width: 50,
					height: 50,
					borderRadius: '50%',
					background: 'radial-gradient(circle at 40% 28%, #8FAECF, #5B7FA8 55%, #40618F)',
				}}
			>
				<div style={{...A(), left: 14, top: 21, width: 7, height: 7, borderRadius: '50%', background: '#16294F'}} />
				<div style={{...A(), left: 29, top: 20, width: 7, height: 7, borderRadius: '50%', background: '#16294F'}} />
			</div>
			</div>
		</div>
	);
};

// S10 790–890：居中小字四句（39px，中心 360,650）
export const S10: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s10[0] || f >= SC.s10[1]) return null;
	const starts = [790, 817, 831, 851];
	const outs = [815, 829, 849, 884];
	return (
		<>
			{CONTENT.beatLines.map((t, i) => {
				const s = starts[i];
				const o = outs[i];
				const alpha = Math.min(ramp(f, s, s + 4), 1 - ramp(f, o, o + 6));
				if (alpha <= 0) return null;
				return (
					<div
						key={t}
						style={{
							...A(),
							left: 0,
							top: 630,
							width: W,
							textAlign: 'center',
							fontFamily: SANS,
							fontWeight: 700,
							fontSize: 35,
							color: C.navy,
							opacity: alpha,
							filter: `blur(${6 * (1 - ramp(f, s, s + 4)) + 4 * ramp(f, o, o + 6)}px)`,
						}}
					>
						{t}
					</div>
				);
			})}
		</>
	);
};

// S11 886–983：Share（Inter 800 215px 紧字距）+ this post（衬线斜体 58px）+ 幽灵（静止）
export const S11: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s11[0]) return null;
	const shareP = easeOut(ramp(f, 886, 896));
	const subA = ramp(f, 892, 902);
	const figP = ramp(f, 888, 898);
	const float = 3 * Math.sin((f - 886) / 19);
	return (
		<div style={{...A(), inset: 0}}>
			{/* 幽灵形象 */}
			<div style={{...A(), inset: 0, opacity: figP, transform: `translateY(${(1 - figP) * 22 + float}px)`}}>
				<div
					style={{
						...A(),
						left: 435,
						top: 645,
						width: 230,
						height: 315,
						borderRadius: '115px 115px 0 0',
						background: 'linear-gradient(180deg, rgba(200,222,246,0.85) 0%, rgba(170,205,242,0.45) 60%, rgba(170,205,242,0) 94%)',
						filter: 'blur(1.5px)',
					}}
				/>
				<div
					style={{
						...A(),
						left: 514,
						top: 567,
						width: 78,
						height: 78,
						borderRadius: '50%',
						border: '2px solid rgba(255,255,255,0.85)',
						background: 'radial-gradient(circle at 42% 32%, #DCE9F8 0%, #AEC3DE 40%, #7C9CC0 78%, #6C8CB4 100%)',
						boxShadow: '0 0 26px 10px rgba(235,246,255,0.9), 0 0 60px 24px rgba(220,238,255,0.45)',
					}}
				>
					<div style={{...A(), left: 27, top: 36, width: 5, height: 5, borderRadius: '50%', background: '#223A5E'}} />
					<div style={{...A(), left: 42, top: 38, width: 5, height: 5, borderRadius: '50%', background: '#223A5E'}} />
				</div>
				<svg viewBox="0 0 720 1280" style={A()}>
					<path d="M 452 812 Q 495 793 548 806 L 512 822 Z" fill="#F4F9FF" />
					<circle cx={664} cy={806} r={15} fill="rgba(235,246,255,0.6)" stroke="rgba(120,150,190,0.7)" strokeWidth={2.5} />
				</svg>
			</div>
			{/* Share 大字 */}
			<div
				style={{
					...A(),
					left: 45 - 50 * (1 - shareP),
					top: 415,
					fontFamily: SANS,
					fontWeight: 800,
					fontSize: 210,
					letterSpacing: -24,
					color: C.shareInk,
					lineHeight: 1,
					whiteSpace: 'nowrap',
					opacity: shareP,
				}}
			>
				{CONTENT.shareTop}
			</div>
			<div
				style={{
					...A(),
					left: 58,
					top: 634,
					fontFamily: SERIF,
					fontStyle: 'italic',
					fontWeight: 700,
					fontSize: 58,
					color: C.shareInk,
					opacity: subA,
					whiteSpace: 'nowrap',
				}}
			>
				{CONTENT.shareSub}
			</div>
		</div>
	);
};
