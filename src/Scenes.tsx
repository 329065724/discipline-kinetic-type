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
	years: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
	pills: ['Same Habits', 'Same Emotions', 'same lack\nof structure'],
	changesTop: 'Everything',
	changesBig: 'Changes',
	chartLabels: ['Invested', 'Withdrawn'],
	tasks: ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'],
	yearText: '1 YEAR',
	beatLines: ['can rewrite', 'your', 'entire', 'future', 'in this game'],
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
export const WipeIn: React.FC<{f: number; start: number; dur?: number; children?: React.ReactNode}> = ({f, start, dur = 13, children}) => {
	const p = ramp(f, start, start + dur);
	if (p <= 0) return null;
	const eo = p * p * (3 - 2 * p);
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
	// 相机缓推；各元素按 ref 实测关键帧绝对定位（720x1280）
	const zoom2 = 1 + 0.64 * ramp(f, 0, 125);
	const lblDissolve = ramp(f, 75, 125);
	const ballX = interpolate(f, [0, 30, 60, 100], [207, 339, 327, 240], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const ballY = interpolate(f, [0, 30, 60, 100], [674, 500, 410, 180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const rodRad = (lerp(47, 38.5, ramp(f, 0, 60)) * Math.PI) / 180;
	const rodLen = 254 * zoom2;
	const heroFade = 1 - ramp(f, 96, 110);
	const numLeft = 94 - 4.2 * f;
	const numTop = 1062 + 2.05 * f;
	const numOp = ramp(f, 0, 12) * (1 - ramp(f, 95, 112));
	const waveAmp = 41;
	const waveY = interpolate(f, [0, 60, 150], [794, 689, 675], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const waveTx = 420 - 7.5 * (f - 12);
	const waveOp = ramp(f, 6, 22);
	const waveDraw = ramp(f, 2, 26);
	const lblX = interpolate(f, [60, 70, 105, 150], [690, 454, 274, 72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const lblY = interpolate(f, [60, 150], [592, 640], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const lblOp = ramp(f, 56, 66) * (1 - ramp(f, 145, 155));
	const heroX = interpolate(f, [0, 60, 125], [79, 120, 150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const heroY = interpolate(f, [0, 60, 125], [541, 251, -80], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<div style={{...A(), inset: 0}}>
			{/* 相机组：线条 + 端点球 + 标签 */}
			<div
				style={{
					...A(),
					inset: 0,
					opacity: heroFade,
					transform: 'none',
				}}
			>
				<div
					style={{
						...A(),
						inset: 0,
						transform: 'none',
						transformOrigin: '250px 640px',
					}}
				>
					<svg viewBox={`0 0 ${W} ${H}`} style={A()}>
						<line x1={ballX} y1={ballY} x2={ballX - rodLen * Math.cos(rodRad)} y2={ballY + rodLen * Math.sin(rodRad)} stroke={C.ink} strokeWidth={10 * zoom2} strokeLinecap="round" />
					</svg>
					<div
						style={{
							...A(),
							left: ballX - 26,
							top: ballY - 26,
							width: 52,
							height: 52,
							borderRadius: '50%',
							background: 'linear-gradient(100deg, rgba(232,238,248,0.95) 0%, rgba(120,146,196,0.85) 12%, #16295A 30%, #0A1638 60%, #060D20 100%)',
						}}
					/>
					<div
						style={{
							...A(),
							left: heroX,
							top: heroY,
							fontFamily: SANS,
							fontWeight: 800,
							fontSize: 43 * zoom2,
							letterSpacing: -1,
							color: C.ink,
							whiteSpace: 'nowrap',
							transform: 'rotate(-6deg)',
							clipPath: `inset(-30% -10% -30% ${(100 * lblDissolve).toFixed(1)}%)`,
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
								waveY - 0.055 * (x - 360) +
								waveAmp *
									(0.55 * Math.sin((x / 260) * Math.PI * 2) +
										0.25 * Math.sin((x / 150) * Math.PI * 2 + 1.3) +
										0.12 * Math.sin((x / 95) * Math.PI * 2 + 4.1));
							return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
						}).join(' ')}
						fill="none"
						stroke="rgba(255,255,255,0.75)"
						strokeWidth={5}
							pathLength={1}
							strokeDasharray={1}
							strokeDashoffset={1 - waveDraw}
						strokeLinecap="round"
					/>
				</g>
			</svg>
			<div
				style={{
					...A(),
					left: lblX,
					top: lblY,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 50,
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
					left: 396,
					top: 1042,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 55,
					color: C.white,
					opacity: 0.22 * ramp(f, 105, 118) * (1 - ramp(f, 145, 155)),
				}}
			>
				{CONTENT.percent}
			</div>
		</div>
	);
};

// S2 146–252：日历卡 335x320@(183,475)，翻年点 f170/181/193/204/212（白页快落卡头→左上飞离），f228 折叠退场
const CAL_FLIPS = [159, 168, 183, 193, 203, 213];

export const S2: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s2[0] || f >= SC.s2[1]) return null;
	const enter = spring({frame: Math.max(0, f - 150), fps: 30, config: {damping: 15, stiffness: 110}});
	let idx = 0;
	for (let i = 0; i < CAL_FLIPS.length; i++) {
		if (f >= CAL_FLIPS[i]) idx = i + 1;
	}
	const fold = ramp(f, 226, 232);
	const out = 1 - ramp(f, 254, 259);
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
				const a = f - (t - 3);
				if (a < 0 || a > 14) return null;
				const fall = Math.min(1, a / 4);
				const exit = Math.max(0, Math.min(1, (a - 5) / 6));
				const x = lerp(196, 120, Math.min(1, a / 5)) - 26 * easeOut(exit);
				const y = lerp(492, 400, Math.min(1, a / 5)) - 40 * easeOut(exit);
				const rot = lerp(-5, -20, Math.min(1, a / 8)) - 5 * easeOut(exit);
				const rx = lerp(48, 20, Math.min(1, a / 8));
				const sc = lerp(0.86, 1.02, Math.min(1, a / 9));
				const op = 1 - ramp(f, t + 8, t + 11);
				if (op <= 0) return null;
				return (
					<div
						key={t}
						style={{
							...A(),
							left: x,
							top: y,
							width: 340,
							height: 250,
							borderRadius: 10,
							background: 'linear-gradient(180deg, #FAFCFF 0%, #E9EFF8 72%, #DDE6F2 88%)',
							border: '1px solid rgba(130,150,180,0.5)',
							borderBottom: '16px solid #66789E',
							transform: `perspective(1000px) rotate(${rot}deg) rotateX(${rx}deg) scale(${sc})`,
							transformOrigin: '50% 100%',
							opacity: op,
							filter: `blur(${1.2 + 4.5 * easeOut(exit)}px)`,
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
					left: 192,
					top: 473,
					width: 349,
					height: 324,
					transform: `scale(${lerp(1.5, 1, enter)}) perspective(1200px) rotateY(-7deg) rotateX(3deg) rotate(-2.5deg)`,
					opacity: enter * out,
					filter: `blur(${lerp(10, 0, enter)}px)`,
				}}
			>
				{/* 蓝色装订环 */}
				<div style={{...A(), left: 28, top: -10, width: 12, height: 26, borderRadius: 6, border: '4px solid #2E4066', opacity: 1 - ramp(f, 228, 234)}} />
				<div style={{...A(), left: 272, top: -10, width: 12, height: 26, borderRadius: 6, border: '4px solid #2E4066', opacity: 1 - ramp(f, 228, 234)}} />
				{/* 卡体 */}
				<div style={{...A(), inset: 0, borderRadius: 14, overflow: 'hidden', opacity: 1 - ramp(f, 228, 234), boxShadow: '0 34px 70px rgba(12,26,70,0.45)'}}>
					<div
						style={{
							height: 52,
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
							height: 272,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							background: 'linear-gradient(180deg, #0C1533, #05070F)',
							fontFamily: SANS,
							fontWeight: 800,
							fontSize: 100,
							letterSpacing: -3,
							color: C.white,
							opacity: 1 - ramp(f, 226, 232),
						}}
					>
						{CONTENT.years[idx]}
					</div>
				</div>
			</div>
			{/* 折叠帐篷（帧坐标实测：后页(173,530)(450,512)(450,645)(173,653)，前页(173,653)(450,645)(507,758)(228,825)，左翻边(140,528)-(140,831)） */}
			{fold > 0 && (
				<svg
					viewBox={`0 0 ${W} ${H}`}
					style={{
						...A(),
						opacity: fold * (1 - ramp(f, 251, 256)),
						transform: `translateY(${-42 * ramp(f, 251, 256)}px) rotate(${-5 * ramp(f, 251, 256)}deg)`,
						transformOrigin: '360px 700px',
					}}
				>
					<defs>
						<linearGradient id="tentBack" x1="0" y1="0" x2="0.3" y2="1">
							<stop offset="0%" stopColor="#101A33" />
							<stop offset="100%" stopColor="#0A1124" />
						</linearGradient>
						<linearGradient id="tentFront" x1="0.1" y1="0" x2="0.9" y2="1">
							<stop offset="0%" stopColor="#1B2A4C" />
							<stop offset="55%" stopColor="#15223E" />
							<stop offset="100%" stopColor="#0E1930" />
						</linearGradient>
					</defs>
					<ellipse cx={330} cy={868} rx={185} ry={18} fill="rgba(24,40,80,0.16)" />
					<polygon points="140,528 173,530 173,653 228,825 173,833 140,831" fill="#0A1124" />
					<polygon points="173,530 450,512 450,645 173,653" fill="url(#tentBack)" />
					<polygon points="173,653 450,645 507,758 228,825" fill="url(#tentFront)" />
					<polygon points="228,825 507,758 505,768 228,835" fill="#2B3D68" />
					<line x1={173} y1={653} x2={450} y2={645} stroke="rgba(120,150,210,0.35)" strokeWidth={2} />
					<rect x={253} y={495} width={9} height={35} rx={4} fill="#24365E" />
					<rect x={460} y={502} width={9} height={33} rx={4} fill="#EAF0F8" />
				</svg>
			)}
			{/* 折叠时飞出的白页 */}
			{f >= 230 && f < 252 && (
				<div
					style={{
						...A(),
						left: lerp(260, -60, ramp(f, 228, 248)),
						top: lerp(230, -220, ramp(f, 228, 248)),
						width: 340,
						height: 250,
						borderRadius: 12,
						background: 'linear-gradient(180deg, #F8FAFE 0%, #E6EDF8 76%, #A9BBD4 100%)',
						border: '1px solid rgba(120,140,170,0.5)',
						transform: `rotate(${lerp(-10, -26, ramp(f, 228, 250))}deg)`,
						opacity: ramp(f, 228, 234) * (1 - ramp(f, 244, 251)),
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

// S3 248–376：三黑卡错峰滑入（250/254/258，卡3从右入），f290-368 相机推近 1→1.16
export const S3: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s3[0] || f >= SC.s3[1]) return null;
	const push = 1 + 0.16 * easeInOut(ramp(f, 290, 368));
	const exit = Math.pow(ramp(f, 364, 370), 2);
	const items = [
		{f0: 267, dur: 8, from: 620, left: 132, top: 438, w: 405, h: 180, size: 42, rot: 12.5},
		{f0: 285, dur: 10, from: -700, left: 91, top: 606, w: 485, h: 160, size: 46, rot: 9.7},
		{f0: 287, dur: 10, from: 760, left: 57, top: 894, w: 615, h: 244, size: 52, rot: 2.7},
	];
	return (
		<div
			style={{
				...A(),
				inset: 0,
				transform: `scale(${push})`,
				transformOrigin: '360px 640px',
				opacity: 1 - exit,
			}}
		>
			{items.map((it, i) => {
				const p = easeOut(ramp(f, it.f0, it.f0 + it.dur));
				return (
					<div
						key={i}
						style={{
							...A(),
							left: it.left,
							top: it.top,
							width: it.w,
							height: it.h,
							background: 'linear-gradient(100deg, #0A1226 0%, #0A1226 55%, #17244E 80%, #2C3F80 96%)',
							borderRadius: 26,
							transform: `translate(${(1 - p) * it.from}px, ${(1 - p) * 24}px) perspective(1400px) rotateY(-6deg) rotate(${it.rot}deg)`,
							opacity: Math.min(1, p * 2.5),
							filter: p < 1 ? `blur(${6 * (1 - p)}px)` : undefined,
							boxShadow: '0 30px 60px rgba(4,10,34,0.4)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'flex-start',
							paddingLeft: it.w * 0.28,
							textAlign: 'left',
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
const TIP_STOPS_F = [368, 384, 392, 412, 432, 456, 480, 504, 528, 540];
const TIP_STOPS_Y = [400, 450, 470, 535, 655, 775, 819, 840, 865, 875];

export const S4: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s4[0] || f >= SC.s4[1]) return null;
	const rise = 1 - easeOut(ramp(f, 365, 370));
	const domeTop = lerp(1150, 655, 1 - rise);
	const tipY = interpolate(f, TIP_STOPS_F, TIP_STOPS_Y, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const penW = (d: number) => interpolate(d, [0, 80, 185, 255, 535, 900], [0, 120, 210, 235, 295, 312], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const ptsL: string[] = [];
	const ptsR: string[] = [];
	for (let y = -220; y <= tipY; y += 20) {
		const half = penW(tipY - y) / 2;
		ptsL.push(`${(360 - half).toFixed(1)},${y.toFixed(1)}`);
		ptsR.push(`${(360 + half).toFixed(1)},${y.toFixed(1)}`);
	}
	const penPath = `M ${ptsL.join(' L ')} L ${ptsR.reverse().join(' L ')} Z`;
	const penOp = ramp(f, 369, 374);
	const darkBall = 1 - ramp(f, 442, 458);
	const pearlP = ramp(f, 442, 458);
	const ballY = tipY + 35;
	const pearlY = tipY + 35;
	const ballR = lerp(21, 26, ramp(f, 480, 528));
	const whipT = ramp(f, 528, 531);
	const whipY = -100 * whipT * whipT;
	const whipRot = -6 * whipT;
	const fade = 1 - ramp(f, 531, 533.5);
	const streaks = ramp(f, 364, 372) * (1 - ramp(f, 372, 382));
	const dTop = domeTop;
	return (
		<div style={{...A(), inset: 0, opacity: Math.pow(ramp(f, 364, 370), 2)}}>
			{/* 甩出残影条带（屏幕固定，f527-537） */}
			{whipT > 0 && (
				<div style={{...A(), inset: 0, opacity: 0.8 * (1 - ramp(f, 528, 533))}}>
					{[0, 1, 2, 3, 4].map((k) => (
						<div
							key={k}
							style={{
								...A(),
								left: 236 + k * 28,
								top: -120 + k * 52,
								width: 118,
								height: 430,
								background: `rgba(46,82,152,${0.5 - k * 0.08})`,
								transform: 'rotate(-18deg)',
								filter: 'blur(3px)',
							}}
						/>
					))}
				</div>
			)}
			<div style={{...A(), inset: 0, opacity: fade, transform: `translateY(${whipY}px) rotate(${whipRot}deg)`, transformOrigin: '360px 900px', filter: `blur(${6 * whipT}px)`}}>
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
				<ellipse cx={360} cy={dTop + 680} rx={680} ry={680} fill="url(#domeG)" />
				<ellipse
					cx={360}
					cy={dTop + 680}
					rx={680}
					ry={680}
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
				<path d={penPath} fill="url(#penBody)" />
				<line x1={322} y1={tipY - 195} x2={360} y2={tipY} stroke="rgba(255,255,255,0.8)" strokeWidth={2.6} />
				<line x1={398} y1={tipY - 195} x2={360} y2={tipY} stroke="rgba(255,255,255,0.8)" strokeWidth={2.6} />
				{darkBall > 0 && <circle cx={360} cy={ballY} r={ballR} fill="url(#inkBallG)" opacity={darkBall} />}
				{pearlP > 0 && <circle cx={360} cy={pearlY} r={ballR} fill="url(#pearlG)" opacity={pearlP} />}
			</svg>
			</div>
		</div>
	);
};

// S5 484–538：Everything + Changes（球面下方，f522-530 退场）
export const S5: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s5[0] || f >= SC.s5[1]) return null;
	const topA = ramp(f, 494, 502);
	const bigA = ramp(f, 492, 506);
	const whipT = ramp(f, 528, 531);
	const out = 1 - ramp(f, 531, 533.5);
	return (
		<div style={{...A(), inset: 0, opacity: out, transform: `translateY(${-100 * whipT * whipT}px) rotate(${-6 * whipT}deg)`, transformOrigin: '360px 900px', filter: `blur(${6 * whipT}px)`}}>
			<div
				style={{
					...A(),
					left: 0,
					top: 992,
					width: W,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 38,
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
					top: 1036,
					width: W,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 900,
					fontSize: 122,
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
						background: 'linear-gradient(190deg, rgba(88,120,205,0.5) 0%, rgba(52,80,160,0.32) 22%, rgba(20,32,70,0.2) 55%, rgba(0,0,0,0) 88%)',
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
						border: '1.5px solid rgba(190,215,245,0.35)',
						background: 'radial-gradient(circle at 42% 30%, rgba(6,10,22,0.95) 0%, rgba(10,18,40,0.82) 52%, rgba(38,66,135,0.55) 84%, rgba(96,148,226,0.65) 97%)',
						boxShadow: '0 16px 36px rgba(90,140,230,0.18)',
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
							borderBottomColor: 'rgba(185,215,252,0.6)',
							borderLeftColor: 'rgba(160,195,245,0.35)',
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
	{tx: 240, cy: 559, ts: 58, blur: 1.2},
	{tx: 225, cy: 647, ts: 82, blur: 2.2},
	{tx: 175, cy: 782, ts: 104, blur: 4.5},
	{tx: 140, cy: 995, ts: 132, blur: 8},
	{tx: 60, cy: 1262, ts: 165, blur: 12},
];

export const S8: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s8[0] || f >= SC.s8[1]) return null;
	const enter = easeInOut(ramp(f, 702, 712));
	const exit = ramp(f, 748, 764);
	const checked = (i: number) => (i === 0 ? ramp(f, 702, 708) : i === 1 ? ramp(f, 710, 716) : i === 2 ? ramp(f, 716, 724) : i === 3 ? ramp(f, 740, 748) : 0);
	const zoomK = easeInOut(ramp(f, 704, 758));
	return (
		<div
			style={{
				...A(),
				inset: 0,
				opacity: 1 - exit,
				filter: `blur(${6 * exit}px)`,
				transform: `scale(${1 + 0.07 * zoomK})`,
				transformOrigin: '360px 450px',
			}}
		>
			{/* 不透明浅蓝底（防止下层黑场透过玻璃面板显灰） */}
			<div style={{...A(), inset: 0, background: 'linear-gradient(165deg, #DCE8FA 0%, #BDD0EE 55%, #A3BAE2 100%)'}} />
			{/* 玻璃面板（顶边沿 28° 斜线，下方为面板区） */}
			<div
				style={{
					...A(),
					inset: 0,
					background: 'linear-gradient(160deg, rgba(214,230,250,0.55) 0%, rgba(160,190,235,0.30) 60%, rgba(130,165,225,0.40) 100%)',
					clipPath: 'polygon(0px 631px, 720px 472px, 720px 1280px, 0px 1280px)',
				}}
			/>
			<div style={{...A(), left: 0, top: 631, width: 800, height: 3.5, background: 'rgba(255,255,255,0.8)', transform: 'rotate(-12.4deg)', transformOrigin: '0 0'}} />
			{/* 任务行 */}
			{ROWS.map((r, i) => {
				const chk = checked(i);
				const bs = r.ts * 0.72;
				return (
					<div
						key={CONTENT.tasks[i]}
						style={{
							...A(),
							left: r.tx - bs - 34,
							top: r.cy - r.ts / 2,
							display: 'flex',
							alignItems: 'center',
							transform: 'rotate(-3.5deg)',
							transformOrigin: '0 50%',
							filter: `blur(${r.blur + 10 * (1 - enter)}px)`,
						}}
					>
						<div
							style={{
								width: bs,
								height: bs,
								borderRadius: bs * 0.18,
								border: `${Math.max(2.5, bs * 0.05)}px solid rgba(255,255,255,0.75)`,
								background: 'rgba(255,255,255,0.16)',
								position: 'relative',
								flexShrink: 0,
							}}
						>
							{chk > 0 && (
								<svg viewBox="0 0 100 100" style={{...A(), left: '-42%', top: '-38%', width: '184%', height: '176%'}}>
									<path
										d="M 16 52 L 42 82 L 90 10"
										fill="none"
										stroke="#1B2E5A"
										strokeWidth={13}
										strokeLinecap="round"
										strokeLinejoin="round"
										pathLength={1}
										strokeDasharray={1}
										strokeDashoffset={1 - chk}
									/>
									<path
										d="M 16 52 L 42 82 L 90 10"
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
								fontSize: r.ts,
								marginLeft: 34,
									transform: 'skewX(-10deg)',
								lineHeight: 1,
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

// S9 746–794：1 YEAR（实测 bbox 49–662 / 619–817）+ 地板(915) + 软拱罩 + 玻璃台(330/510@700–890) + 小球(318,707)
export const S9: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s9[0] || f >= SC.s9[1]) return null;
	const zoom = 1 + 0.08 * (1 - easeInOut(ramp(f, 750, 770)));
	const textA = ramp(f, 748, 758) * (1 - ramp(f, 787, 790));
	const sceneA = ramp(f, 754, 768) * (1 - ramp(f, 787, 790));
	const textExit = 300 * ramp(f, 787, 790);
	return (
		<div style={{...A(), inset: 0, transform: `scale(${zoom})`, transformOrigin: '360px 640px'}}>
			<div
				style={{
					...A(),
					left: 47,
					top: 596,
					transform: `translateX(${-textExit}px)`,
					fontFamily: IMPACT,
					fontWeight: 400,
					fontSize: 250,
					letterSpacing: -1,
					color: C.yearInk,
					lineHeight: 1,
					whiteSpace: 'nowrap',
					opacity: textA,
				}}
			>
				{CONTENT.yearText}
			</div>
			<div style={{...A(), inset: 0, opacity: sceneA}}>
			{/* 地板（地平线实测 915） */}
			<div style={{...A(), left: 0, top: 915, width: W, height: 365, background: 'linear-gradient(180deg, rgba(240,247,253,0.75), rgba(185,208,240,0.45))'}}>
				<div style={{...A(), left: 0, top: 0, width: W, height: 3, background: 'rgba(255,255,255,0.9)'}} />
			</div>
			{/* 拱罩：软光无描边 */}
			<div
				style={{
					...A(),
					left: 258,
					top: 726,
					width: 300,
					height: 190,
					borderRadius: '150px 150px 0 0',
					background: 'radial-gradient(120% 100% at 50% 100%, rgba(255,255,255,0.55) 0%, rgba(232,242,253,0.26) 48%, rgba(220,234,250,0) 82%)',
					filter: 'blur(7px)',
				}}
			/>
			{/* 玻璃台：两道竖向亮缝 x=330 / x=510，底边 890 */}
			<div
				style={{
					...A(),
					left: 330,
					top: 700,
					width: 180,
					height: 190,
					background: 'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(206,224,247,0.18) 55%, rgba(188,210,240,0.30) 100%)',
					transform: 'skewX(-6deg)',
				}}
			>
				<div style={{...A(), left: 0, top: 0, width: 2, height: '100%', background: 'rgba(255,255,255,0.75)'}} />
				<div style={{...A(), left: 178, top: 0, width: 2, height: '100%', background: 'rgba(255,255,255,0.6)'}} />
				<div style={{...A(), left: 0, top: 0, width: '100%', height: 2, background: 'rgba(255,255,255,0.5)'}} />
			</div>
			{/* 白色卡片（实测 400–478 / 658–730） */}
			<div style={{...A(), left: 403, top: 672, width: 62, height: 56, borderRadius: 4, background: 'rgba(255,255,255,0.92)', transform: 'rotate(7deg)'}} />
			{/* 小球（实测圆心 318,707，清透玻璃球） */}
			<div
				style={{
					...A(),
					left: 298,
					top: 687,
					width: 40,
					height: 40,
					borderRadius: '50%',
					background: 'radial-gradient(circle at 38% 26%, #A8CBE8 0%, #7BA7D0 38%, #4E7CAF 76%, #3C6698 100%)',
					boxShadow: '0 0 10px 2px rgba(210,232,250,0.55)',
				}}
			>
				<div style={{...A(), left: 11, top: 8, width: 9, height: 8, borderRadius: '50%', background: 'rgba(240,250,255,0.9)', filter: 'blur(0.5px)'}} />
			</div>
			</div>
		</div>
	);
};

// S10 790–890：居中小字四句（39px，中心 360,650）
export const S10: React.FC<{f: number}> = ({f}) => {
	if (f < SC.s10[0] || f >= SC.s10[1]) return null;
	const starts = [789, 808, 816, 828, 850];
	const outs = [808, 814, 826, 844, 880];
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
							transform: `translateX(${i === 0 ? 80 * (1 - easeOut(ramp(f, 786, 792))) : 0}px) translateY(${i === 0 ? 24 * (1 - easeOut(ramp(f, 789, 795))) : 0}px)`,
							opacity: alpha,
							filter: `blur(${10 * (1 - ramp(f, s, s + 5)) + 8 * ramp(f, o, o + 7)}px)`,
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
						left: 440,
						top: 672,
						width: 300,
						height: 220,
						borderRadius: '150px 150px 0 0',
						background: 'linear-gradient(180deg, rgba(200,222,246,0.55) 0%, rgba(170,205,242,0.30) 60%, rgba(170,205,242,0) 94%)',
						filter: 'blur(1.5px)',
					}}
				/>
				<div
					style={{
						...A(),
						left: 505,
						top: 580,
						width: 100,
						height: 100,
						borderRadius: '50%',
						border: '2px solid rgba(255,255,255,0.85)',
						background: 'radial-gradient(circle at 42% 32%, #DCE9F8 0%, #AEC3DE 40%, #7C9CC0 78%, #6C8CB4 100%)',
						boxShadow: '0 0 26px 10px rgba(235,246,255,0.9), 0 0 60px 24px rgba(220,238,255,0.45)',
					}}
				>
					<div style={{...A(), left: 38, top: 42, width: 6, height: 6, borderRadius: '50%', background: '#223A5E'}} />
					<div style={{...A(), left: 55, top: 44, width: 6, height: 6, borderRadius: '50%', background: '#223A5E'}} />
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
					left: 46 - 50 * (1 - shareP),
					top: 422,
					fontFamily: SANS,
					fontWeight: 800,
					fontSize: 242,
					letterSpacing: -24,
					color: C.shareInk,
					lineHeight: 1,
					whiteSpace: 'nowrap',
					opacity: shareP,
					transform: `rotate(${-8 * (1 - shareP)}deg) translateY(${-36 * (1 - shareP)}px) scaleX(0.886)`, transformOrigin: 'left top',
				}}
			>
				{CONTENT.shareTop}
			</div>
			<div
				style={{
					...A(),
					left: 59,
					top: 641,
					fontFamily: SERIF,
					fontStyle: 'italic',
					fontWeight: 700,
					fontSize: 66,
					color: C.yearInk,
					opacity: subA,
					whiteSpace: 'nowrap',
					transform: 'scaleX(0.89)',
					transformOrigin: 'left top',
				}}
			>
				{CONTENT.shareSub}
			</div>
		</div>
	);
};
