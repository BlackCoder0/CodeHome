export type LightingSettings = {
  enabled: boolean;
  angle: number;
  brightness: number;
  color: string;
};

export const COLOR_PRESETS = ["#ffffff", "#d7d7d7", "#8f8f8f"] as const;
export const INITIAL_LIGHT: LightingSettings = {
  enabled: true,
  angle: 42,
  brightness: 1550,
  color: COLOR_PRESETS[0],
};
