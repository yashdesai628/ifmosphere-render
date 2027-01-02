// Custom actions and full-frame custom shots for Future22.
// shots.json declares no custom actions or custom-flag segments; registries remain empty and typed.
import React from 'react';
import type { ActionArgs, CustomProps } from './render';
import type { Pose } from '../../brand';

export const ACTIONS: Record<string, (a: ActionArgs) => Pose> = {};

export const CUSTOM: Record<string, React.FC<CustomProps>> = {};
