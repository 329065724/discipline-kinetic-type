import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FontGate} from './fonts';
import {ramp} from './theme';
import {Background, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, WipeIn} from './Scenes';

// Discipline · 自律与时间：全片纯帧函数，无 CSS 动画/定时器
const Timeline: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{backgroundColor: '#6889E6', overflow: 'hidden'}}>
			<Background f={f} />
			{/* 中后段背景饱和度渐增（S7 之后底色更蓝更实） */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: 'linear-gradient(180deg, rgba(120,155,225,0.08) 0%, rgba(76,116,204,0.24) 100%)',
					opacity: ramp(f, 690, 724),
				}}
			/>
			<S1 f={f} />
			<S2 f={f} />
			<S3 f={f} />
			<S4 f={f} />
			<S5 f={f} />
			<S6 f={f} />
			<WipeIn f={f} start={628}>
				<S7 f={f} />
			</WipeIn>
			<WipeIn f={f} start={701} dur={9}>
				<S8 f={f} />
			</WipeIn>
			<S9 f={f} />
			<S10 f={f} />
			<S11 f={f} />
		</AbsoluteFill>
	);
};

export const DisciplineKinetic: React.FC = () => (
	<FontGate>
		<Timeline />
	</FontGate>
);
