import { colors } from './colors';
import { spacing } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';
import { typography } from './typography';
import { motion as motionTokens } from './motion';

export const tokens = {
  colors,
  spacing,
  radius,
  shadows,
  typography,
  motion: motionTokens,
} as const;
