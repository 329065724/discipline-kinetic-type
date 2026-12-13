import React from 'react';
import {spring, useVideoConfig} from 'remotion';
import {C, SANS, SERIF, W, H, FPS, clamp01, ramp, lerp, easeOut, easeInOut, hash, SC} from './theme';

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
	const haloX = lerp(150, 430, ramp(f, 0, 983));
	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgMid} 45%, ${C.bgBottom} 100%)`,
			}}
		>
			<div
				style={{
					position: 'absolute',
					left: haloX - 420,
					top: -180,
					width: 840,
					height: 700,
					background: `radial-gradient(closest-side, ${C.halo}, rgba(247,250,255,0))`,
				}}
			/>
		</div>
	);
};

// S1 0–178：斜线描画 + 白波 + 大数字，相机缓慢左移
export const S1: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s1;
	if (f < a || f >= b) return null;
	const draw = easeOut(ramp(f, 10, 55));
	const dotP = ramp(f, 50, 58);
	const pan = f > 55 ? -(f - 55) * 2.0 : 0; const zoom = 1 + easeInOut(ramp(f, 25, 175)) * 0.5;
	const waveP = easeOut(ramp(f, 32, 72));
	const titleOut = 1 - ramp(f, 150, 172);
	const numOut = 1 - ramp(f, 120, 152);
	const x0 = 28;
	const y0 = 560;
	const x1 = 262;
	const y1 = 240;
	return (
		<div style={{...A(), left: pan, top: 0, width: W, height: H, transform: `scale(${zoom})`, transformOrigin: '32% 52%'}}>
			<svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				<line
					x1={x0}
					y1={y0}
					x2={lerp(x0, x1, draw)}
					y2={lerp(y0, y1, draw)}
					stroke={C.ink}
					strokeWidth={13}
					strokeLinecap="round"
				/>
			</svg>
			{/* 端点圆点 */}
			<div
				style={{
					position: 'absolute',
					left: x1 - 17,
					top: y1 - 17,
					width: 34 * dotP,
					height: 34 * dotP,
					borderRadius: '50%',
					background: '#16255C',
					opacity: dotP,
				}}
			/>
			{/* Extreme discipline 标签 */}
			<div
				style={{
					position: 'absolute',
					left: x1 - 96,
					top: y1 - 86,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 30,
					color: C.ink,
					whiteSpace: 'nowrap',
					opacity: ramp(f, 5, 18) * titleOut,
				}}
			>
				{CONTENT.lineLabel}
			</div>
			{/* 白波线 + Casual Trying */}
			<svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
				<path
					d={Array.from({length: 61}, (_, i) => {
						const x = -40 + i * 13.2;
						const y = 650 + 40 * Math.sin((x - 180) / 120);
						return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
					}).join(' ')}
					fill="none"
					stroke="rgba(255,255,255,0.85)"
					strokeWidth={5}
					pathLength={1}
					strokeDasharray={1}
					strokeDashoffset={1 - waveP}
				/>
			</svg>
			<div
				style={{
					position: 'absolute',
					left: 430,
					top: 596,
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 23,
					color: C.white,
					whiteSpace: 'nowrap',
					opacity: ramp(f, 42, 56) * (1 - ramp(f, 168, 184)),
				}}
			>
				{CONTENT.waveLabel}
			</div>
			{/* 底部大数字 */}
			<div
				style={{
					position: 'absolute',
					left: 8,
					top: 1040,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 138,
					letterSpacing: -6,
					color: C.white,
					opacity: 0.55 * ramp(f, 0, 22) * numOut,
				}}
			>
				{CONTENT.bigNum}
			</div>
			<div
				style={{
					position: 'absolute',
					left: 32,
					top: 1222,
					fontFamily: SANS,
					fontWeight: 500,
					fontSize: 26,
					color: C.white,
					opacity: 0.42 * ramp(f, 4, 26) * numOut,
				}}
			>
				{CONTENT.bigNumSub}
			</div>
			{/* 35% 尾段浮现 */}
			<div
				style={{
					position: 'absolute',
					left: 560 - pan * 0.3,
					top: 990,
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 26,
					color: C.white,
					opacity: 0.55 * ramp(f, 150, 168),
				}}
			>
				{CONTENT.percent}
			</div>
		</div>
	);
};

// S2 165–345：Calendar 翻页卡 2019→2024
export const S2: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s2;
	if (f < a || f >= b) return null;
	const enter = spring({frame: Math.max(0, f - 168), fps: 30, config: {damping: 14, stiffness: 120}});
	const idx = Math.min(5, Math.max(0, Math.floor((f - 168) / 10)));
	const phase = f - 168 - idx * 10;
	const flip = idx > 0 && phase < 6 ? 1 - phase / 6 : 0;
	const exit = ramp(f, 272, 296);
	const floatY = 3 * Math.sin(f / 9);
	const cardW = 466;
	const cardH = 386;
	return (
		<div
			style={{
				position: 'absolute',
				left: 66,
				top: 196 + (1 - enter) * 60 + floatY,
				width: cardW,
				height: cardH,
				transform: `scale(${lerp(0.62, 1, enter)}) rotateZ(-1.5deg) rotateX(${exit * 55}deg) translateY(${exit * 46}px)`,
				opacity: enter * (1 - exit),
				filter: `blur(${exit * 5}px)`,
				perspective: 900,
			}}
		>
			{/* 堆叠纸页 */}
			<div style={{position: 'absolute', left: 30, top: 68, width: cardW, height: cardH, background: C.pageBack, borderRadius: 22, transform: 'rotate(5deg)', opacity: 0.9}} />
			<div style={{position: 'absolute', left: 17, top: 19, width: cardW, height: cardH, background: C.pageBack2, borderRadius: 22, transform: 'rotate(2.6deg)'}} />
			{/* 主体 */}
			<div style={{position: 'absolute', inset: 0, background: '#101C4A', borderRadius: 22, overflow: 'hidden', boxShadow: '0 44px 90px rgba(12,26,70,0.45)'}}>
				<div style={{height: 68, background: 'linear-gradient(180deg,#F2F6FC,#D5E0F2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 26, color: '#1B2A52', letterSpacing: 0.5}}>
					{CONTENT.calendarBrand}
				</div>
				<div style={{height: cardH - 68, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 172, color: C.white, letterSpacing: 3}}>
					{CONTENT.years[idx]}
				</div>
			</div>
			{/* 翻页白页 */}
			{flip > 0 && (
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 68,
						width: cardW,
						height: cardH - 34,
						background: 'linear-gradient(180deg,#F7FAFE,#DCE7F6)',
						borderRadius: '0 0 20px 20px',
						transformOrigin: 'top center',
						transform: `rotateX(${-180 * (1 - flip)}deg)`,
						boxShadow: '0 14px 24px rgba(10,20,60,0.35)',
						overflow: 'hidden',
					}}
				>
					{Array.from({length: 6}, (_, i) => (
						<div key={i} style={{position: 'absolute', left: 30, right: 30, top: 30 + i * 44, height: 14, background: 'rgba(150,170,210,0.35)', borderRadius: 3}} />
					))}
				</div>
			)}
		</div>
	);
};

// S3 345–425：三张黑卡错峰入场 + 相机缓推
export const S3: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s3;
	if (f < a || f >= b) return null;
	const push = 1 + 0.09 * ramp(f, 292, 392);
	const exit = ramp(f, 372, 392);
	const items = [
		{text: CONTENT.pills[0], f0: 270, w: 400, h: 112, size: 40, serif: false, rot: -3, dx: -10},
		{text: CONTENT.pills[1], f0: 281, w: 424, h: 112, size: 40, serif: false, rot: -1, dx: 0},
		{text: CONTENT.pills[2], f0: 291, w: 480, h: 208, size: 52, serif: true, rot: 2, dx: 14},
	];
	let yCur = 400;
	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				transform: `scale(${push}) translateY(${-exit * 30}px)`,
				opacity: 1 - exit,
				filter: `blur(${exit * 6}px)`,
			}}
		>
			{items.map((it, i) => {
				const lf = f - it.f0;
				const p = spring({frame: Math.max(0, lf), fps: 30, config: {damping: 14, stiffness: 110}});
				const y = yCur;
				yCur += it.h + 42;
				const glitch = lf >= 0 && lf < 7;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: W / 2 - it.w / 2 + it.dx,
							top: y + (1 - p) * 90,
							width: it.w,
							height: it.h,
							background: C.black,
							borderRadius: 14,
							transform: `rotateZ(${it.rot}deg) scale(${p})`,
							opacity: p,
							boxShadow: '0 26px 48px rgba(4,10,34,0.4)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							textAlign: 'center',
							color: C.white,
							fontFamily: it.serif ? SERIF : SANS,
							fontStyle: it.serif ? 'italic' : 'normal',
							fontWeight: it.serif ? 700 : 700,
							fontSize: it.size,
							lineHeight: 1.15,
							whiteSpace: 'pre-line',
							overflow: 'hidden',
						}}
					>
						{glitch ? (
							<div style={{position: 'absolute', inset: 0}}>
								{Array.from({length: 5}, (_, k) => (
									<div
										key={k}
										style={{
											position: 'absolute',
											left: (hash(i * 17 + k + Math.floor(f)) - 0.5) * 22,
											top: `${k * 20}%`,
											width: '100%',
											height: '20%',
											background: C.black,
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
										}}
									>
										{it.text.split('\n')[0]}
									</div>
								))}
							</div>
						) : (
							it.text
						)}
					</div>
				);
			})}
		</div>
	);
};

// S4 420–660：深蓝球体 + 金属钢笔尖下探 + 白墨珠
export const S4: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s4;
	if (f < a || f >= b) return null;
	const domeUp = easeOut(ramp(f, 378, 418));
	const domeY = lerp(1650, 1180, domeUp);
	const tipY = lerp(-520, -95, easeInOut(ramp(f, 395, 470)));
	const sway = 2.4 * Math.sin(f / 11);
	const inkP = ramp(f, 450, 505);
	const ballP = spring({frame: Math.max(0, f - 462), fps: 30, config: {damping: 13}});
	const fade = 1 - ramp(f, 552, 585);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: fade}}>
			{/* 球体 */}
			<div
				style={{
					position: 'absolute',
					left: W / 2 - 660,
					top: domeY - 620,
					width: 1320,
					height: 1300,
					borderRadius: '50%',
					background: `radial-gradient(closest-side at 50% 18%, ${C.domeLite} 0%, ${C.dome} 62%, ${C.dome} 100%)`,
				}}
			/>
			{/* 钢笔尖 */}
			<svg
				viewBox={`${W / 2 - 160} ${848 - 700 + tipY} 320 720`}
				style={{position: 'absolute', inset: 0, transform: `translateX(${sway}px)`}}
			>
				<defs>
					<linearGradient id="penBody" x1="0" y1="0" x2="1" y2="0">
						<stop offset="0%" stopColor="#0A1740" />
						<stop offset="34%" stopColor="#4E74CE" />
						<stop offset="50%" stopColor="#9DB8EC" />
						<stop offset="66%" stopColor="#2A4C9C" />
						<stop offset="100%" stopColor="#0A1740" />
					</linearGradient>
				</defs>
				<g transform={`translate(0 ${tipY})`}>
					<polygon
						points={`${W / 2 - 62},${848 - 620} ${W / 2 + 62},${848 - 620} ${W / 2 + 44},${848 - 300} ${W / 2 + 11},${848 - 40} ${W / 2},${848} ${W / 2 - 11},${848 - 40} ${W / 2 - 44},${848 - 300}`}
						fill="url(#penBody)"
					/>
					<line x1={W / 2 - 12} y1={848 - 340} x2={W / 2 - 2} y2={848 - 26} stroke="rgba(255,255,255,0.85)" strokeWidth={2.6} />
					<line x1={W / 2 + 12} y1={848 - 340} x2={W / 2 + 2} y2={848 - 26} stroke="rgba(255,255,255,0.85)" strokeWidth={2.6} />
				</g>
				{/* 墨点 / 白珠 */}
				{inkP > 0 && ballP === 0 && (
					<circle cx={W / 2} cy={800} r={lerp(9, 20, inkP)} fill={C.dome} />
				)}
				{ballP > 0 && (
					<g>
						<defs>
							<radialGradient id="ballG" cx="0.38" cy="0.32" r="0.9">
								<stop offset="0%" stopColor="#FFFFFF" />
								<stop offset="42%" stopColor="#D8E6FA" />
								<stop offset="100%" stopColor="#8FA9E4" />
							</radialGradient>
						</defs>
						<circle cx={W / 2} cy={800} r={26 * ballP} fill="url(#ballG)" stroke="rgba(255,255,255,0.8)" strokeWidth={2.2} />
					</g>
				)}
			</svg>
		</div>
	);
};

// S5 575–645：Everything Changes + 斜向拖尾退场
export const S5: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s5;
	if (f < a || f >= b) return null;
	const topA = ramp(f, 564, 572);
	const bigP = spring({frame: Math.max(0, f - 568), fps: 30, config: {damping: 13, stiffness: 130}});
	const outP = ramp(f, 580, 596);
	const gone = 1 - ramp(f, 588, 600);
	const dx = -260 * outP;
	const dy = 70 * outP;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: gone, transform: `translate(${dx}px, ${dy}px)`}}>
			{Array.from({length: 5}, (_, k) => (
				<div
					key={k}
					style={{
						position: 'absolute',
						left: 0,
						top: 878 + k * -18 * outP,
						width: W,
						textAlign: 'center',
						fontFamily: SANS,
						fontWeight: 800,
						fontSize: 118,
						letterSpacing: -6,
						color: C.white,
						opacity: k === 0 ? bigP : 0.14 * outP * (1 - k / 6),
						transform: `translate(${k * 34 * outP}px, ${k * 26 * outP}px) scale(${lerp(0.85, 1, bigP)})`,
					}}
				>
					{CONTENT.changesBig}
				</div>
			))}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 806 + (1 - topA) * 16,
					width: W,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 36,
					color: C.white,
					opacity: topA,
				}}
			>
				{CONTENT.changesTop}
			</div>
		</div>
	);
};

// S6 588–662：40.256 + Invested/Withdrawn 阶梯折线，相机右移
const chartPts = () => {
	const pts: Array<[number, number]> = [[40, 1080]];
	let x = 70;
	let y = 1140;
	for (let i = 0; i < 10; i++) {
		x += 66;
		pts.push([x, y]);
		x += 6;
		y -= 62;
		pts.push([x, y]);
	}
	return pts;
};

export const S6: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s6;
	if (f < a || f >= b) return null;
	const pan = 2.2 * (f - a);
	const draw = easeOut(ramp(f, 590, 612));
	const numA = 0.55 * ramp(f, 588, 602) * (1 - ramp(f, 640, 656));
	const inA = ramp(f, 594, 604);
	const outA = ramp(f, 596, 606);
	const fade = 1 - ramp(f, 652, 662);
	const pts = chartPts();
	const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
	return (
		<div style={{position: 'absolute', inset: 0, opacity: fade}}>
			<svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, transform: `translateX(${-pan}px)`}}>
				<path d={d} fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
				<g opacity={inA}>
					<path d="M120 1010 l0 40 l34 0" fill="none" stroke={C.smallInk} strokeWidth={1.6} />
					<text x={128} y={1006} fontFamily={SANS} fontSize={20} fill={C.smallInk} fontWeight={600}>
						{CONTENT.chartLabels[0]}
					</text>
				</g>
				<g opacity={outA}>
					<text x={430} y={560} fontFamily={SANS} fontSize={20} fill={C.smallInk} fontWeight={600}>
						{CONTENT.chartLabels[1]}
					</text>
				</g>
			</svg>
		</div>
	);
};

// S7 660–706：黑场深蓝剪影，呼吸浮动
export const S7: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s7;
	if (f < a || f >= b) return null;
	const fade = ramp(f, 660, 666);
	const breath = 1 + 0.006 * Math.sin(((f - 660) / 40) * Math.PI * 2);
	return (
		<div style={{position: 'absolute', inset: 0, background: C.blackStage, opacity: fade}}>
			<div style={{position: 'absolute', left: 510 - 85, top: 748, width: 170 * breath, height: 300 * breath, transform: 'translateX(-50%)', transformOrigin: '50% 100%'}}>
				<div style={{position: 'absolute', left: 85 - 42, top: 0, width: 84, height: 84, borderRadius: '50%', background: 'radial-gradient(circle at 38% 30%, #26376F, #0B1230 78%)'}} />
				<div style={{position: 'absolute', left: 0, top: 96, width: 170, height: 220, borderRadius: 85, background: 'linear-gradient(180deg,#15214B, #070C22 70%)'}} />
			</div>
		</div>
	);
};

// S8 704–764：玻璃倾斜 Task 清单卡
export const S8: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s8;
	if (f < a || f >= b) return null;
	const enter = spring({frame: Math.max(0, f - 704), fps: 30, config: {damping: 15}});
	const exit = ramp(f, 752, 764);
	const floatY = 4 * Math.sin((f - 704) / 30);
	const sizes = [44, 58, 72, 88, 104];
	const checkedAt = [714, 730, 745, 757, null];
	return (
		<div
			style={{
				position: 'absolute',
				left: 30,
				top: 150 + floatY,
				width: 680,
				height: 900,
				perspective: 1000,
				opacity: enter * (1 - exit),
				filter: `blur(${1 + exit * 12}px)`,
			}}
		>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 26,
					background: 'linear-gradient(160deg, rgba(255,255,255,0.62), rgba(186,206,240,0.30))',
					border: '1px solid rgba(255,255,255,0.55)',
					boxShadow: '0 34px 66px rgba(20,40,90,0.28)',
					transform: `rotateY(-12deg) rotateX(26deg) rotateZ(-1.5deg) scale(${lerp(0.94, 1, enter)})`,
					padding: '64px 56px',
					display: 'flex',
					flexDirection: 'column',
					gap: 52,
				}}
			>
				{CONTENT.tasks.map((t, i) => {
					const rowIn = easeOut(ramp(f, 705 + i * 6, 713 + i * 6));
					const ca = checkedAt[i];
					const chk = ca ? ramp(f, ca, ca + 6) : 0;
					return (
						<div key={t} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: rowIn, transform: `translateX(${(1 - rowIn) * 34}px)`, filter: `blur(${(exit * 6 + Math.max(0, i - 1) * 2.4).toFixed(1)}px)`}}>
							<div style={{width: 40, height: 40, borderRadius: 10, border: '3px solid rgba(255,255,255,0.65)', position: 'relative', flexShrink: 0}}>
								{chk > 0 && (
									<svg viewBox="0 0 40 40" style={{position: 'absolute', inset: 0}}>
										<path d="M8 22 L17 31 L32 11" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - chk} />
									</svg>
								)}
							</div>
							<span style={{fontFamily: SANS, fontWeight: 800, fontSize: sizes[i], color: 'rgba(255,255,255,0.97)', letterSpacing: 0.5, textShadow: '0 2px 8px rgba(30,55,120,0.25)'}}>
								{t}
							</span>
						</div>
					);
				})}
			</div>
		</div>
	);
};

// S9 762–795：1 YEAR 大字 + 白窗格块 + 剪影
export const S9: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s9;
	if (f < a || f >= b) return null;
	const enter = spring({frame: Math.max(0, f - 762), fps: 30, config: {damping: 13}});
	const exit = ramp(f, 786, 795);
	const glitch = f >= 770 && f < 779;
	const floatY = Math.sin((f - 762) / 7) * 4;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: enter * (1 - exit), transform: `scale(${lerp(0.9, 1, enter) - exit * 0.06}) translateY(${floatY}px)`}}>
			<div style={{position: 'absolute', left: 40, top: 610, width: W - 60, textAlign: 'left', fontFamily: SERIF, fontWeight: 700, fontSize: 138, letterSpacing: -6, color: C.yearInk, clipPath: glitch ? 'inset(38% 0 30% 0)' : undefined, transform: `translateX(${glitch ? (hash(Math.floor(f)) - 0.5) * 14 : 0}px)`}}>
				{CONTENT.yearText}
			</div>
			<div style={{position: 'absolute', left: 150, top: 812, width: 92, height: 100, borderRadius: 6, background: 'rgba(255,255,255,0.55)'}} />
			<div style={{position: 'absolute', left: 256, top: 806, width: 66, height: 80, borderRadius: 6, background: 'rgba(255,255,255,0.4)'}} />
			<div style={{position: 'absolute', left: 186, top: 768, width: 26, height: 26, borderRadius: '50%', background: 'rgba(120,150,220,0.85)'}} />
		</div>
	);
};

// S10 792–884：居中小字逐句序列
export const S10: React.FC<{f: number}> = ({f}) => {
	const [a, b] = SC.s10;
	if (f < a || f >= b) return null;
	const starts = [792, 812, 832, 852];
	return (
		<>
			{CONTENT.beatLines.map((t, i) => {
				const s = starts[i];
				const alpha = Math.min(ramp(f, s, s + 5), 1 - ramp(f, s + 15, s + 20));
				if (alpha <= 0) return null;
				return (
					<div
						key={t}
						style={{
							position: 'absolute',
							left: 0,
							top: 860,
							width: W,
							textAlign: 'center',
							fontFamily: SANS,
							fontWeight: 700,
							fontSize: 32,
							color: C.smallInk,
							opacity: alpha,
						}}
					>
						{t}
					</div>
				);
			})}
		</>
	);
};

// S11 880–983：Share this post + 发光剪影
export const S11: React.FC<{f: number}> = ({f}) => {
	const [a] = SC.s11;
	if (f < a) return null;
	const enter = spring({frame: Math.max(0, f - 880), fps: 30, config: {damping: 14}});
	const subA = ramp(f, 888, 898);
	const float = 2.6 * Math.sin((f - 880) / 17);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div
				style={{
					position: 'absolute',
					left: lerp(-80, 40, enter),
					top: lerp(700, 640, enter),
					fontFamily: SERIF,
					fontWeight: 700,
					fontSize: 138,
					color: C.shareInk,
					letterSpacing: 1,
					opacity: enter,
				}}
			>
				{CONTENT.shareTop}
			</div>
			<div style={{position: 'absolute', left: 60, top: 790, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 40, color: C.inkSoft, opacity: subA}}>
				{CONTENT.shareSub}
			</div>
			<div style={{position: 'absolute', left: 500, top: 560 + float, width: 195, height: 300, opacity: enter}}>
				<div style={{position: 'absolute', left: 46, top: 0, width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(180deg,#DCE9FA,#8FBAE8)', border: '2px solid rgba(255,255,255,0.95)'}} />
				<div style={{position: 'absolute', left: 0, top: 76, width: 166, height: 224, borderRadius: 56, background: 'linear-gradient(180deg,#EFF5FD 0%,#B7CFF2 45%,#8FAEEA 100%)', boxShadow: '0 16px 34px rgba(40,70,140,0.25)'}} />
				<svg viewBox="0 0 166 224" style={{position: 'absolute', left: 0, top: 76}}>
					<path d="M42 130 Q83 110 124 130" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={4} strokeLinecap="round" />
				</svg>
				<div style={{position: 'absolute', left: 180, top: 196, width: 20, height: 20, borderRadius: '50%', background: 'rgba(255,255,255,0.75)', border: '2px solid rgba(90,120,200,0.55)'}} />
			</div>
		</div>
	);
};


