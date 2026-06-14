import type { AnnualEnergyRecord, RealtimeEnergyData } from '../types';

export const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
export const fiscalMonths = ['4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月', '1月', '2月', '3月'];

export const energyData = {
  electricity: {
    total: 3183.85,
    monthly: [201.11, 258.47, 257.3, 273.55, 268.02, 271.68, 280.13, 281.12, 249.8, 282.56, 267.1, 293.01]
  },
  gas: {
    total: 960,
    monthly: [114.84, 111.39, 58.99, 48.91, 42.3, 50.7, 63.1, 79.39, 82.82, 92.09, 95.71, 119.76]
  },
  solar: {
    total: 31.45,
    monthly: [0, 0, 0, 0, 0, 0, 0, 5.36, 9.02, 5.39, 6.57, 5.1]
  },
  heat: {
    total: 33517.09
  },
  diesel: {
    total: 11.75
  },
  cost: {
    total: 5953.61,
    electricityPrice: 0.75,
    gasPrice: 3.91,
    standardCoal: 16531.21
  },
  efficiency: 87.5,
  realtimeBase: {
    electricity: 1492,
    gas: 259,
    solar: 11
  }
};

export const annualEnergyHistory: Record<number, AnnualEnergyRecord> = {
  2021: {
    electricity: { monthly: [32.1, 76.2, 77.8, 70.9, 67.8, 50.3, 51.5, 59.7, 59.1, 59.8, 58.1, 69.5], total: 732.0 },
    gas: { monthly: [28.5, 27.2, 36.1, 37.8, 35.4, 33.5, 35.0, 36.9, 36.2, 40.5, 36.8, 45.9], total: 433.8 },
    cost: { electricityPrice: 0.62, gasPrice: 3.0 }
  },
  2022: {
    electricity: { monthly: [33.8, 80.3, 82.0, 74.7, 71.5, 53.1, 54.4, 63.0, 62.4, 63.1, 61.3, 73.3], total: 772.9 },
    gas: { monthly: [29.3, 28.0, 37.5, 39.2, 36.8, 34.8, 36.2, 38.1, 37.5, 42.0, 38.2, 47.6], total: 445.2 },
    cost: { electricityPrice: 0.63, gasPrice: 3.1 }
  },
  2023: {
    electricity: { monthly: [35.4, 84.2, 85.9, 78.3, 74.9, 55.7, 57.1, 66.1, 65.5, 66.2, 64.3, 76.9], total: 810.5 },
    gas: { monthly: [30.2, 28.8, 38.8, 40.5, 38.1, 36.0, 37.5, 39.5, 38.8, 43.5, 39.6, 49.5], total: 460.8 },
    cost: { electricityPrice: 0.64, gasPrice: 3.15 }
  },
  2024: {
    electricity: { monthly: [36.5, 86.5, 88.3, 80.5, 77.0, 57.3, 58.7, 67.9, 67.2, 67.9, 66.0, 79.0], total: 832.5 },
    gas: { monthly: [30.9, 29.3, 39.6, 41.3, 38.9, 36.7, 38.2, 40.2, 39.5, 44.2, 40.1, 50.2], total: 469.1 },
    cost: { electricityPrice: 0.64, gasPrice: 3.18 }
  },
  2025: {
    electricity: {
      monthly: [201.11, 258.47, 257.3, 273.55, 268.02, 271.68, 280.13, 281.12, 249.8, 282.56, 267.1, 293.01],
      total: 3183.85,
      totalAmount: 23814.44,
      totalStandardCoal: 3912.95
    },
    gas: {
      monthly: [114.84, 111.39, 58.99, 48.91, 42.3, 50.7, 63.1, 79.39, 82.82, 92.09, 95.71, 119.76],
      total: 960,
      totalAmount: 35721.66,
      totalStandardCoal: 12618.26
    },
    cost: { electricityPrice: 0.75, gasPrice: 3.91 }
  },
  2026: {
    electricity: {
      monthly: [201.11, 258.47, 257.3, 273.55, 268.02, 271.68, 280.13, 281.12, 249.8, 282.56, 267.1, 293.01],
      total: 3183.85,
      totalAmount: 23814.44,
      totalStandardCoal: 3912.95
    },
    gas: {
      monthly: [114.84, 111.39, 58.99, 48.91, 42.3, 50.7, 63.1, 79.39, 82.82, 92.09, 95.71, 119.76],
      total: 960,
      totalAmount: 35721.66,
      totalStandardCoal: 12618.26
    },
    cost: { electricityPrice: 0.75, gasPrice: 3.91 }
  }
};

const pad = (value: number) => String(value).padStart(2, '0');

export function formatDateInput(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function getElectricityFactor(hour: number) {
  if (hour >= 5 && hour <= 6) return 0.7;
  if (hour >= 7 && hour <= 11) return 1.4;
  if (hour >= 12 && hour <= 13) return 0.95;
  if (hour >= 14 && hour <= 18) return 1.5;
  if (hour >= 19 && hour <= 21) return 0.3;
  if (hour >= 22 || hour <= 4) return 0.05;
  return 0.5;
}

export function getGasFactor(hour: number) {
  return hour >= 7 && hour <= 18 ? 1 : 0.9;
}

export function getSolarFactor(hour: number) {
  if (hour >= 6 && hour <= 18) {
    const sunPosition = Math.sin(((hour - 6) / 12) * Math.PI);
    return Math.max(0, sunPosition * sunPosition);
  }
  return 0.02;
}

const stableWave = (index: number, salt: number) => 0.9 + Math.sin(index * 1.73 + salt) * 0.08 + Math.cos(index * 0.67 + salt) * 0.05;
const realtimeState = {
  electricity: energyData.realtimeBase.electricity,
  gas: energyData.realtimeBase.gas,
  solar: energyData.realtimeBase.solar,
  lastElectricityTick: Date.now(),
  lastGasTick: Date.now(),
  lastSolarTick: Date.now()
};

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);
const incrementDecimalOnly = (base: number, value: number, delta: number) => Math.min(value + delta, Math.trunc(base) + 0.99);

export function generateDailyData() {
  const now = new Date();
  return Array.from({ length: 30 }, (_, index) => {
    const offset = 29 - index;
    const date = new Date(now.getTime() - offset * 24 * 60 * 60 * 1000);
    const weekdayFactor = date.getDay() >= 1 && date.getDay() <= 5 ? 1.1 : 0.9;
    const trendFactor = 1 + Math.sin((index + 1) / 5) * 0.1;
    return {
      date: formatDateInput(date),
      electricity: 105 * trendFactor * weekdayFactor * stableWave(index, 0.2),
      gas: 32 * trendFactor * weekdayFactor * stableWave(index, 1.2),
      solar: 1.05 * trendFactor * Math.max(0.2, stableWave(index, 2.2)),
      temperature: 16 + Math.sin(index / 3) * 7,
      humidity: 55 + Math.cos(index / 4) * 13
    };
  });
}

export function generateHourlyData() {
  const now = new Date();
  return Array.from({ length: 24 }, (_, index) => {
    const offset = 23 - index;
    const date = new Date(now.getTime() - offset * 60 * 60 * 1000);
    const hour = date.getHours();
    const weekendFactor = date.getDay() === 0 || date.getDay() === 6 ? 0.65 : 1;
    const wave = stableWave(index, 3.1);
    return {
      time: `${pad(hour)}:00`,
      electricity: Math.max(4.5, 48 * getElectricityFactor(hour) * weekendFactor * wave),
      gas: Math.max(1.1, 12 * getGasFactor(hour) * weekendFactor * wave),
      solar: Math.max(0.02, 1.2 * getSolarFactor(hour) * stableWave(index, 4.4)),
      loadFactor: 0.4 + (index % 9) * 0.045,
      powerFactor: 0.88 + (index % 7) * 0.012
    };
  });
}

export function updateRealTimeData(): RealtimeEnergyData {
  const now = new Date();
  const timestamp = now.getTime();

  while (timestamp - realtimeState.lastElectricityTick >= 3000) {
    realtimeState.electricity = incrementDecimalOnly(
      energyData.realtimeBase.electricity,
      realtimeState.electricity,
      randomBetween(0.01, 0.05)
    );
    realtimeState.lastElectricityTick += 3000;
  }

  while (timestamp - realtimeState.lastGasTick >= 4000) {
    realtimeState.gas = incrementDecimalOnly(
      energyData.realtimeBase.gas,
      realtimeState.gas,
      randomBetween(0.01, 0.03)
    );
    realtimeState.lastGasTick += 4000;
  }

  while (timestamp - realtimeState.lastSolarTick >= 8000) {
    realtimeState.solar = incrementDecimalOnly(energyData.realtimeBase.solar, realtimeState.solar, 0.01);
    realtimeState.lastSolarTick += 8000;
  }

  return {
    electricity: realtimeState.electricity,
    gas: realtimeState.gas,
    solar: realtimeState.solar,
    timestamp: now
  };
}
