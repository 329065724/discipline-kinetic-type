import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FontGate} from './fonts';
import {Background, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11} from './Scenes';

// Discipline · 自律与时间：全片纯帧函数，无 CSS 动画/定时器
const Timeline: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{backgroundColor: '#6889E6', overflow: 'hidden'}}>
			<Background f={f} />
			<S1 f={f} />
			<S2 f={f} />
			<S3 f={f} />
			<S4 f={f} />
			<S5 f={f} />
			<S6 f={f} />
			<S7 f={f} />
			<S8 f={f} />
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
