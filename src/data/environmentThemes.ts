export type EnvironmentTheme = 'morning' | 'sunset' | 'night';

export interface ThemePaletteConfig {
  id: EnvironmentTheme;
  label: string;
  skyHorizon: string;
  skyLow: string;
  skyMid: string;
  skyZenith: string;
  fogColor: string;
  fogDensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  keyPos: [number, number, number];
  keyColor: string;
  keyIntensity: number;
  fillPos: [number, number, number];
  fillColor: string;
  fillIntensity: number;
  exposure: number;
  cloudColorA: string;
  cloudColorB: string;
  cloudOpacityA: number;
  cloudOpacityB: number;
  groundColor: string;
  hillColor: string;
  waterColor: string;
  waterRoughness: number;
  waterMetalness: number;
  cityTint: string;
  cityEmissive: string;
  cityEmissiveIntensity: number;
  envKeyColor: string;
  envKeyIntensity: number;
  envRingColor: string;
  envRingIntensity: number;
  envFillColor: string;
  envFillIntensity: number;
  headlightConeOpacity: number;
  headlightIntensity: number;
  headlightDistance: number;
  showStars: boolean;
}

export const ENVIRONMENT_THEMES: Record<EnvironmentTheme, ThemePaletteConfig> = {
  morning: {
    id: 'morning',
    label: 'Morning',
    skyHorizon: '#F9F2E2',
    skyLow: '#EFE7D4',
    skyMid: '#C9D9E3',
    skyZenith: '#8AA7C0',
    fogColor: '#EFE6D6',
    fogDensity: 0.0028,
    hemiSky: '#FFF9ED',
    hemiGround: '#7B6A56',
    hemiIntensity: 1.15,
    ambientColor: '#FFF6E6',
    ambientIntensity: 0.38,
    keyPos: [62, 54, 42],
    keyColor: '#FFF1D6',
    keyIntensity: 2.25,
    fillPos: [-48, 28, -95],
    fillColor: '#CADAE6',
    fillIntensity: 0.62,
    exposure: 0.94,
    cloudColorA: '#FFFFFF',
    cloudColorB: '#F5EFE2',
    cloudOpacityA: 0.5,
    cloudOpacityB: 0.42,
    groundColor: '#D8C9B2',
    hillColor: '#7F8A57',
    waterColor: '#819EA9',
    waterRoughness: 0.2,
    waterMetalness: 0.42,
    cityTint: '#E8D9C1',
    cityEmissive: '#000000',
    cityEmissiveIntensity: 0,
    envKeyColor: '#FFF6E4',
    envKeyIntensity: 1.9,
    envRingColor: '#CFE0EC',
    envRingIntensity: 1.35,
    envFillColor: '#E9DEC8',
    envFillIntensity: 1.0,
    headlightConeOpacity: 0.024,
    headlightIntensity: 10,
    headlightDistance: 24,
    showStars: false,
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset',
    skyHorizon: '#FFF1D8',
    skyLow: '#F3B99D',
    skyMid: '#E9A6A6',
    skyZenith: '#8A6A6E',
    fogColor: '#F2CBB4',
    fogDensity: 0.0036,
    hemiSky: '#F9DFCE',
    hemiGround: '#5E4B3F',
    hemiIntensity: 0.92,
    ambientColor: '#FFE9CF',
    ambientIntensity: 0.28,
    keyPos: [48, 36, 46],
    keyColor: '#FFDFB6',
    keyIntensity: 1.95,
    fillPos: [-52, 26, -110],
    fillColor: '#E6B2AE',
    fillIntensity: 0.55,
    exposure: 0.88,
    cloudColorA: '#FFE7CE',
    cloudColorB: '#F5C0B2',
    cloudOpacityA: 0.42,
    cloudOpacityB: 0.38,
    groundColor: '#CEB9A2',
    hillColor: '#85865C',
    waterColor: '#C89E92',
    waterRoughness: 0.24,
    waterMetalness: 0.45,
    cityTint: '#D9B7A0',
    cityEmissive: '#000000',
    cityEmissiveIntensity: 0,
    envKeyColor: '#FFE2BA',
    envKeyIntensity: 1.75,
    envRingColor: '#F3B99D',
    envRingIntensity: 1.35,
    envFillColor: '#E9A6A6',
    envFillIntensity: 0.95,
    headlightConeOpacity: 0.05,
    headlightIntensity: 22,
    headlightDistance: 34,
    showStars: false,
  },
  night: {
    id: 'night',
    label: 'Night',
    skyHorizon: '#2D374A',
    skyLow: '#1E2738',
    skyMid: '#141B29',
    skyZenith: '#0A0F18',
    fogColor: '#19212F',
    fogDensity: 0.0038,
    hemiSky: '#586D8E',
    hemiGround: '#2A231E',
    hemiIntensity: 0.65,
    ambientColor: '#303C54',
    ambientIntensity: 0.26,
    keyPos: [-42, 48, 38],
    keyColor: '#BED0EB',
    keyIntensity: 1.2,
    fillPos: [36, 18, 28],
    fillColor: '#FFCE91',
    fillIntensity: 0.9,
    exposure: 0.94,
    cloudColorA: '#3B4861',
    cloudColorB: '#2A354A',
    cloudOpacityA: 0.28,
    cloudOpacityB: 0.22,
    groundColor: '#3B3632',
    hillColor: '#2E362E',
    waterColor: '#263448',
    waterRoughness: 0.16,
    waterMetalness: 0.62,
    cityTint: '#363E4D',
    cityEmissive: '#F2C57E',
    cityEmissiveIntensity: 0.38,
    envKeyColor: '#FFD59E',
    envKeyIntensity: 1.65,
    envRingColor: '#7B95BC',
    envRingIntensity: 1.25,
    envFillColor: '#3D5070',
    envFillIntensity: 0.95,
    headlightConeOpacity: 0.14,
    headlightIntensity: 48,
    headlightDistance: 46,
    showStars: true,
  },
};
