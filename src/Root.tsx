import React from 'react';
import {Composition} from 'remotion';
import {DisciplineKinetic} from './DisciplineKinetic';
import {FPS, FRAMES, H, W} from './theme';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="DisciplineKinetic"
		component={DisciplineKinetic}
		durationInFrames={FRAMES}
		fps={FPS}
		width={W}
		height={H}
	/>
);
