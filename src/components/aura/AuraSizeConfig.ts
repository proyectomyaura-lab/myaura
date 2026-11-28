/**
 * myAura Design System
 * Configuración centralizada de tamaños.
 *
 * Todos los valores están expresados en píxeles.
 */

export const auraSizePx = {
  xxs: 24,
  xs: 28,
  sm: 32,
  md: 36,
  lg: 40,
  xl: 48,
  xxl: 56,
  xxxl: 64,
} as const;

export type AuraSize = keyof typeof auraSizePx;