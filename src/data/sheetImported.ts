// AUTO-GENERATED directly from uploaded Core Scores & Variant Scoring CSVs.
// Do not edit manually — re-run generator from CSV attachments when updated.
import { CarModel, CarVariant, CoreKey } from "../types/car";

export interface CoreProfileData {
  name: string;
  brand: string;
  powerBhp: number;
  torqueNm: number;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  wheelbaseMm: number;
  groundClearanceMm: number;
  bootSpaceL: number;
  engineLabel: string;
  txLabel: string;
  ncapRating: string;
  aop: number;
  cop: number;
  scores: Record<CoreKey, number>;
  weightedTotal65: number;
  pctScore: number;
}

export const VERIFIED_CORE_PROFILES: Record<string, CoreProfileData> = {
  "Punch EV 40": {
    "name": "Punch EV 40",
    "brand": "Tata",
    "powerBhp": 127,
    "torqueNm": 154,
    "lengthMm": 3880,
    "widthMm": 1742,
    "heightMm": 1622,
    "wheelbaseMm": 2445,
    "groundClearanceMm": 195,
    "bootSpaceL": 366,
    "engineLabel": "EV",
    "txLabel": "EV",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.09,
    "cop": 45,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 7.08,
      "legroom": 5.52,
      "rearSeatWidth": 4.6,
      "headroom": 5.6,
      "bootspace": 6.8,
      "interiorQuality": 6,
      "rideComfort": 6.25,
      "handlingStability": 6.25,
      "fuelEfficiency": 9,
      "nvhLevels": 8.5,
      "safety": 9.75,
      "groundClearance": 7.5,
      "transmission": 10
    },
    "weightedTotal65": 45.72,
    "pctScore": 70.33
  },
  "Nexon EV 45": {
    "name": "Nexon EV 45",
    "brand": "Tata",
    "powerBhp": 145,
    "torqueNm": 215,
    "lengthMm": 3995,
    "widthMm": 1802,
    "heightMm": 1625,
    "wheelbaseMm": 2498,
    "groundClearanceMm": 190,
    "bootSpaceL": 350,
    "engineLabel": "EV",
    "txLabel": "EV",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.86,
    "cop": 44.95,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 8.68,
      "legroom": 6.47,
      "rearSeatWidth": 7.6,
      "headroom": 5.7,
      "bootspace": 6.3,
      "interiorQuality": 6.75,
      "rideComfort": 7,
      "handlingStability": 7.25,
      "fuelEfficiency": 10,
      "nvhLevels": 9,
      "safety": 9.52,
      "groundClearance": 7,
      "transmission": 10
    },
    "weightedTotal65": 50.38,
    "pctScore": 77.5
  },
  "Syros EV 42": {
    "name": "Syros EV 42",
    "brand": "Kia",
    "powerBhp": 135,
    "torqueNm": 255,
    "lengthMm": 3995,
    "widthMm": 1805,
    "heightMm": 1670,
    "wheelbaseMm": 2550,
    "groundClearanceMm": 197,
    "bootSpaceL": 390,
    "engineLabel": "EV",
    "txLabel": "EV",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.21,
    "cop": 44.42,
    "scores": {
      "reliability": 9,
      "enginePerformance": 9.12,
      "legroom": 6.89,
      "rearSeatWidth": 7.75,
      "headroom": 7.7,
      "bootspace": 7.5,
      "interiorQuality": 9,
      "rideComfort": 5.75,
      "handlingStability": 5,
      "fuelEfficiency": 10,
      "nvhLevels": 9,
      "safety": 9.29,
      "groundClearance": 7.7,
      "transmission": 10
    },
    "weightedTotal65": 53.05,
    "pctScore": 81.62
  },
  "3XO EV 39": {
    "name": "3XO EV 39",
    "brand": "Mahindra",
    "powerBhp": 150,
    "torqueNm": 310,
    "lengthMm": 3990,
    "widthMm": 1821,
    "heightMm": 1647,
    "wheelbaseMm": 2600,
    "groundClearanceMm": 190,
    "bootSpaceL": 295,
    "engineLabel": "EV",
    "txLabel": "EV",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.36,
    "cop": 45,
    "scores": {
      "reliability": 7.25,
      "enginePerformance": 10.53,
      "legroom": 7.68,
      "rearSeatWidth": 8.55,
      "headroom": 6.7,
      "bootspace": 4.5,
      "interiorQuality": 8.25,
      "rideComfort": 7.5,
      "handlingStability": 8.25,
      "fuelEfficiency": 9,
      "nvhLevels": 9,
      "safety": 9.43,
      "groundClearance": 7,
      "transmission": 10
    },
    "weightedTotal65": 54.61,
    "pctScore": 84.01
  },
  "Magnite Turbo MT": {
    "name": "Magnite Turbo MT",
    "brand": "Nissan",
    "powerBhp": 99,
    "torqueNm": 152,
    "lengthMm": 3994,
    "widthMm": 1758,
    "heightMm": 1572,
    "wheelbaseMm": 2500,
    "groundClearanceMm": 205,
    "bootSpaceL": 336,
    "engineLabel": "3C Turbo",
    "txLabel": "MT",
    "ncapRating": "5★ Adult / 3★ Child (GNCAP)",
    "aop": 30.41,
    "cop": 33.64,
    "scores": {
      "reliability": 7,
      "enginePerformance": 5.76,
      "legroom": 6.49,
      "rearSeatWidth": 5.4,
      "headroom": 3.3,
      "bootspace": 5.8,
      "interiorQuality": 4.5,
      "rideComfort": 6.25,
      "handlingStability": 5.5,
      "fuelEfficiency": 5,
      "nvhLevels": 4.75,
      "safety": 7.95,
      "groundClearance": 8.5,
      "transmission": 0
    },
    "weightedTotal65": 35.87,
    "pctScore": 55.18
  },
  "Punch NA AMT": {
    "name": "Punch NA AMT",
    "brand": "Tata",
    "powerBhp": 87,
    "torqueNm": 115,
    "lengthMm": 3876,
    "widthMm": 1742,
    "heightMm": 1615,
    "wheelbaseMm": 2445,
    "groundClearanceMm": 193,
    "bootSpaceL": 366,
    "engineLabel": "3C NA",
    "txLabel": "AMT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.58,
    "cop": 45,
    "scores": {
      "reliability": 5.75,
      "enginePerformance": 4.01,
      "legroom": 5.51,
      "rearSeatWidth": 4.6,
      "headroom": 5.2,
      "bootspace": 6.8,
      "interiorQuality": 5.5,
      "rideComfort": 6.75,
      "handlingStability": 6.25,
      "fuelEfficiency": 5.25,
      "nvhLevels": 4,
      "safety": 9.66,
      "groundClearance": 7.3,
      "transmission": 5
    },
    "weightedTotal65": 36.51,
    "pctScore": 56.17
  },
  "Magnite Turbo CVT": {
    "name": "Magnite Turbo CVT",
    "brand": "Nissan",
    "powerBhp": 99,
    "torqueNm": 152,
    "lengthMm": 3994,
    "widthMm": 1758,
    "heightMm": 1572,
    "wheelbaseMm": 2500,
    "groundClearanceMm": 205,
    "bootSpaceL": 336,
    "engineLabel": "3C Turbo",
    "txLabel": "CVT",
    "ncapRating": "5★ Adult / 3★ Child (GNCAP)",
    "aop": 30.41,
    "cop": 33.64,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 5.76,
      "legroom": 6.49,
      "rearSeatWidth": 5.4,
      "headroom": 3.3,
      "bootspace": 5.8,
      "interiorQuality": 4.5,
      "rideComfort": 6.25,
      "handlingStability": 5.5,
      "fuelEfficiency": 4.75,
      "nvhLevels": 4.75,
      "safety": 7.95,
      "groundClearance": 8.5,
      "transmission": 9.3
    },
    "weightedTotal65": 38.57,
    "pctScore": 59.34
  },
  "Nexon MT": {
    "name": "Nexon MT",
    "brand": "Tata",
    "powerBhp": 118,
    "torqueNm": 170,
    "lengthMm": 3995,
    "widthMm": 1804,
    "heightMm": 1620,
    "wheelbaseMm": 2498,
    "groundClearanceMm": 208,
    "bootSpaceL": 382,
    "engineLabel": "3C Turbo",
    "txLabel": "MT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.41,
    "cop": 43.83,
    "scores": {
      "reliability": 5.5,
      "enginePerformance": 6.61,
      "legroom": 6.31,
      "rearSeatWidth": 7.7,
      "headroom": 5.5,
      "bootspace": 7.3,
      "interiorQuality": 6.75,
      "rideComfort": 7.75,
      "handlingStability": 7.25,
      "fuelEfficiency": 4.75,
      "nvhLevels": 5.5,
      "safety": 9.34,
      "groundClearance": 8.8,
      "transmission": 0
    },
    "weightedTotal65": 40.87,
    "pctScore": 62.87
  },
  "Nexon AMT": {
    "name": "Nexon AMT",
    "brand": "Tata",
    "powerBhp": 118,
    "torqueNm": 170,
    "lengthMm": 3995,
    "widthMm": 1804,
    "heightMm": 1620,
    "wheelbaseMm": 2498,
    "groundClearanceMm": 208,
    "bootSpaceL": 382,
    "engineLabel": "3C Turbo",
    "txLabel": "AMT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.41,
    "cop": 43.83,
    "scores": {
      "reliability": 5,
      "enginePerformance": 5.86,
      "legroom": 6.31,
      "rearSeatWidth": 7.7,
      "headroom": 5.5,
      "bootspace": 7.3,
      "interiorQuality": 6.75,
      "rideComfort": 7.75,
      "handlingStability": 7.25,
      "fuelEfficiency": 4.75,
      "nvhLevels": 5.5,
      "safety": 9.34,
      "groundClearance": 8.8,
      "transmission": 5
    },
    "weightedTotal65": 41.55,
    "pctScore": 63.93
  },
  "Nexon DCT": {
    "name": "Nexon DCT",
    "brand": "Tata",
    "powerBhp": 118,
    "torqueNm": 170,
    "lengthMm": 3995,
    "widthMm": 1804,
    "heightMm": 1620,
    "wheelbaseMm": 2498,
    "groundClearanceMm": 208,
    "bootSpaceL": 382,
    "engineLabel": "3C Turbo",
    "txLabel": "DCT wet",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.41,
    "cop": 43.83,
    "scores": {
      "reliability": 4.75,
      "enginePerformance": 6.86,
      "legroom": 6.31,
      "rearSeatWidth": 7.7,
      "headroom": 5.5,
      "bootspace": 7.3,
      "interiorQuality": 6.75,
      "rideComfort": 7.75,
      "handlingStability": 7.25,
      "fuelEfficiency": 4.5,
      "nvhLevels": 5.5,
      "safety": 9.34,
      "groundClearance": 8.8,
      "transmission": 8.3
    },
    "weightedTotal65": 43.22,
    "pctScore": 66.49
  },
  "Sonet DCT": {
    "name": "Sonet DCT",
    "brand": "Kia",
    "powerBhp": 118,
    "torqueNm": 172,
    "lengthMm": 3995,
    "widthMm": 1790,
    "heightMm": 1642,
    "wheelbaseMm": 2500,
    "groundClearanceMm": 205,
    "bootSpaceL": 385,
    "engineLabel": "3C Turbo",
    "txLabel": "DCT dry",
    "ncapRating": "1★ Adult / 3★ Child (GNCAP)",
    "aop": 21.29,
    "cop": 28.57,
    "scores": {
      "reliability": 6.75,
      "enginePerformance": 6.9,
      "legroom": 6.32,
      "rearSeatWidth": 7,
      "headroom": 6.5,
      "bootspace": 7.3,
      "interiorQuality": 8.5,
      "rideComfort": 5.5,
      "handlingStability": 6.5,
      "fuelEfficiency": 5,
      "nvhLevels": 7.25,
      "safety": 4.32,
      "groundClearance": 8.5,
      "transmission": 7.3
    },
    "weightedTotal65": 43.5,
    "pctScore": 66.92
  },
  "3XO mPFI MT": {
    "name": "3XO mPFI MT",
    "brand": "Mahindra",
    "powerBhp": 110,
    "torqueNm": 200,
    "lengthMm": 3990,
    "widthMm": 1821,
    "heightMm": 1647,
    "wheelbaseMm": 2600,
    "groundClearanceMm": 201,
    "bootSpaceL": 295,
    "engineLabel": "3C mPFI",
    "txLabel": "MT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.36,
    "cop": 45,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 6.93,
      "legroom": 7.68,
      "rearSeatWidth": 8.55,
      "headroom": 6.7,
      "bootspace": 4.5,
      "interiorQuality": 7.5,
      "rideComfort": 7.75,
      "handlingStability": 8.25,
      "fuelEfficiency": 4.75,
      "nvhLevels": 7.25,
      "safety": 9.43,
      "groundClearance": 8.1,
      "transmission": 0
    },
    "weightedTotal65": 44.18,
    "pctScore": 67.97
  },
  "Venue Turbo DCT": {
    "name": "Venue Turbo DCT",
    "brand": "Hyundai",
    "powerBhp": 118,
    "torqueNm": 172,
    "lengthMm": 3995,
    "widthMm": 1800,
    "heightMm": 1665,
    "wheelbaseMm": 2520,
    "groundClearanceMm": 190,
    "bootSpaceL": 375,
    "engineLabel": "3C Turbo",
    "txLabel": "DCT dry",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.15,
    "cop": 44.46,
    "scores": {
      "reliability": 6.75,
      "enginePerformance": 6.9,
      "legroom": 6.61,
      "rearSeatWidth": 7.5,
      "headroom": 7.5,
      "bootspace": 7,
      "interiorQuality": 8.5,
      "rideComfort": 5.5,
      "handlingStability": 6.5,
      "fuelEfficiency": 5,
      "nvhLevels": 7.5,
      "safety": 9.47,
      "groundClearance": 7,
      "transmission": 7.3
    },
    "weightedTotal65": 44.85,
    "pctScore": 69
  },
  "Brezza NA TC": {
    "name": "Brezza NA TC",
    "brand": "Suzuki",
    "powerBhp": 102,
    "torqueNm": 139,
    "lengthMm": 3995,
    "widthMm": 1790,
    "heightMm": 1685,
    "wheelbaseMm": 2500,
    "groundClearanceMm": 200,
    "bootSpaceL": 328,
    "engineLabel": "4C NA",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.41,
    "cop": 43,
    "scores": {
      "reliability": 9.75,
      "enginePerformance": 5.86,
      "legroom": 6.49,
      "rearSeatWidth": 7,
      "headroom": 8.4,
      "bootspace": 5.6,
      "interiorQuality": 5.25,
      "rideComfort": 6.75,
      "handlingStability": 6.5,
      "fuelEfficiency": 5.5,
      "nvhLevels": 7.75,
      "safety": 8.71,
      "groundClearance": 8,
      "transmission": 9.7
    },
    "weightedTotal65": 46.03,
    "pctScore": 70.82
  },
  "Grand Vitara TC": {
    "name": "Grand Vitara TC",
    "brand": "Suzuki",
    "powerBhp": 102,
    "torqueNm": 139,
    "lengthMm": 4345,
    "widthMm": 1795,
    "heightMm": 1645,
    "wheelbaseMm": 2600,
    "groundClearanceMm": 208,
    "bootSpaceL": 373,
    "engineLabel": "4C NA",
    "txLabel": "TC",
    "ncapRating": "Untested",
    "aop": 30.41,
    "cop": 43,
    "scores": {
      "reliability": 9.75,
      "enginePerformance": 5.86,
      "legroom": 7.98,
      "rearSeatWidth": 7.25,
      "headroom": 6.6,
      "bootspace": 7,
      "interiorQuality": 5.5,
      "rideComfort": 8.25,
      "handlingStability": 6.25,
      "fuelEfficiency": 5.5,
      "nvhLevels": 6.25,
      "safety": 8.71,
      "groundClearance": 8.8,
      "transmission": 9.7
    },
    "weightedTotal65": 47.17,
    "pctScore": 72.57
  },
  "Kylaq TC": {
    "name": "Kylaq TC",
    "brand": "Skoda",
    "powerBhp": 114,
    "torqueNm": 178,
    "lengthMm": 3995,
    "widthMm": 1783,
    "heightMm": 1619,
    "wheelbaseMm": 2566,
    "groundClearanceMm": 189,
    "bootSpaceL": 360,
    "engineLabel": "3C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.88,
    "cop": 45,
    "scores": {
      "reliability": 6.75,
      "enginePerformance": 7.4,
      "legroom": 7.23,
      "rearSeatWidth": 6.65,
      "headroom": 5.4,
      "bootspace": 6.6,
      "interiorQuality": 7.5,
      "rideComfort": 7.25,
      "handlingStability": 9,
      "fuelEfficiency": 4.25,
      "nvhLevels": 7,
      "safety": 9.96,
      "groundClearance": 6.9,
      "transmission": 9.7
    },
    "weightedTotal65": 47.2,
    "pctScore": 72.61
  },
  "3XO Turbo TC": {
    "name": "3XO Turbo TC",
    "brand": "Mahindra",
    "powerBhp": 129,
    "torqueNm": 230,
    "lengthMm": 3990,
    "widthMm": 1821,
    "heightMm": 1647,
    "wheelbaseMm": 2600,
    "groundClearanceMm": 201,
    "bootSpaceL": 295,
    "engineLabel": "3C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 29.36,
    "cop": 45,
    "scores": {
      "reliability": 6,
      "enginePerformance": 8.25,
      "legroom": 7.68,
      "rearSeatWidth": 8.55,
      "headroom": 6.7,
      "bootspace": 4.5,
      "interiorQuality": 7.5,
      "rideComfort": 7.75,
      "handlingStability": 8.25,
      "fuelEfficiency": 3.5,
      "nvhLevels": 7.25,
      "safety": 9.43,
      "groundClearance": 8.1,
      "transmission": 9.7
    },
    "weightedTotal65": 47.58,
    "pctScore": 73.2
  },
  "Sierra NA MT": {
    "name": "Sierra NA MT",
    "brand": "Tata",
    "powerBhp": 105,
    "torqueNm": 145,
    "lengthMm": 4340,
    "widthMm": 1841,
    "heightMm": 1715,
    "wheelbaseMm": 2730,
    "groundClearanceMm": 205,
    "bootSpaceL": 430,
    "engineLabel": "4C NA",
    "txLabel": "MT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.14,
    "cop": 44.73,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 5.65,
      "legroom": 9.54,
      "rearSeatWidth": 9.55,
      "headroom": 9.8,
      "bootspace": 8.8,
      "interiorQuality": 9,
      "rideComfort": 9,
      "handlingStability": 7.25,
      "fuelEfficiency": 5.25,
      "nvhLevels": 7.75,
      "safety": 9.74,
      "groundClearance": 8.5,
      "transmission": 0
    },
    "weightedTotal65": 47.14,
    "pctScore": 72.52
  },
  "Kushaq MT": {
    "name": "Kushaq MT",
    "brand": "Skoda",
    "powerBhp": 114,
    "torqueNm": 178,
    "lengthMm": 4229,
    "widthMm": 1760,
    "heightMm": 1612,
    "wheelbaseMm": 2651,
    "groundClearanceMm": 188,
    "bootSpaceL": 385,
    "engineLabel": "3C Turbo",
    "txLabel": "MT",
    "ncapRating": "5★ (GNCAP)",
    "aop": 30.88,
    "cop": 45,
    "scores": {
      "reliability": 7,
      "enginePerformance": 7.65,
      "legroom": 8.6,
      "rearSeatWidth": 5.5,
      "headroom": 5.1,
      "bootspace": 7.3,
      "interiorQuality": 9,
      "rideComfort": 8,
      "handlingStability": 9.75,
      "fuelEfficiency": 5,
      "nvhLevels": 8.5,
      "safety": 9.96,
      "groundClearance": 6.8,
      "transmission": 0
    },
    "weightedTotal65": 47.63,
    "pctScore": 73.28
  },
  "Kushaq TC": {
    "name": "Kushaq TC",
    "brand": "Skoda",
    "powerBhp": 114,
    "torqueNm": 178,
    "lengthMm": 4229,
    "widthMm": 1760,
    "heightMm": 1612,
    "wheelbaseMm": 2651,
    "groundClearanceMm": 188,
    "bootSpaceL": 385,
    "engineLabel": "3C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (GNCAP)",
    "aop": 30.88,
    "cop": 45,
    "scores": {
      "reliability": 6.75,
      "enginePerformance": 7.9,
      "legroom": 8.6,
      "rearSeatWidth": 5.5,
      "headroom": 5.1,
      "bootspace": 7.3,
      "interiorQuality": 9,
      "rideComfort": 8,
      "handlingStability": 9.75,
      "fuelEfficiency": 4.25,
      "nvhLevels": 8.5,
      "safety": 9.96,
      "groundClearance": 6.8,
      "transmission": 9.7
    },
    "weightedTotal65": 50.6,
    "pctScore": 77.85
  },
  "Duster MT": {
    "name": "Duster MT",
    "brand": "Renault",
    "powerBhp": 99,
    "torqueNm": 166,
    "lengthMm": 4346,
    "widthMm": 1815,
    "heightMm": 1701,
    "wheelbaseMm": 2657,
    "groundClearanceMm": 212,
    "bootSpaceL": 518,
    "engineLabel": "3C Turbo",
    "txLabel": "MT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.49,
    "cop": 45,
    "scores": {
      "reliability": 7,
      "enginePerformance": 6.01,
      "legroom": 7.74,
      "rearSeatWidth": 8.25,
      "headroom": 9.1,
      "bootspace": 11.5,
      "interiorQuality": 7.5,
      "rideComfort": 9.5,
      "handlingStability": 9.5,
      "fuelEfficiency": 5,
      "nvhLevels": 7.75,
      "safety": 9.64,
      "groundClearance": 9.2,
      "transmission": 0
    },
    "weightedTotal65": 47.94,
    "pctScore": 73.75
  },
  "Victoris NA TC": {
    "name": "Victoris NA TC",
    "brand": "Suzuki",
    "powerBhp": 102,
    "torqueNm": 139,
    "lengthMm": 4360,
    "widthMm": 1795,
    "heightMm": 1655,
    "wheelbaseMm": 2600,
    "groundClearanceMm": 210,
    "bootSpaceL": 439,
    "engineLabel": "4C NA",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.66,
    "cop": 43,
    "scores": {
      "reliability": 9.75,
      "enginePerformance": 5.86,
      "legroom": 7.98,
      "rearSeatWidth": 7.25,
      "headroom": 7.1,
      "bootspace": 9,
      "interiorQuality": 7,
      "rideComfort": 8.25,
      "handlingStability": 6.25,
      "fuelEfficiency": 5.5,
      "nvhLevels": 7,
      "safety": 8.95,
      "groundClearance": 9,
      "transmission": 9.7
    },
    "weightedTotal65": 49.12,
    "pctScore": 75.57
  },
  "Sierra NA DCT": {
    "name": "Sierra NA DCT",
    "brand": "Tata",
    "powerBhp": 105,
    "torqueNm": 145,
    "lengthMm": 4340,
    "widthMm": 1841,
    "heightMm": 1715,
    "wheelbaseMm": 2730,
    "groundClearanceMm": 205,
    "bootSpaceL": 430,
    "engineLabel": "4C NA",
    "txLabel": "DCT wet",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.14,
    "cop": 44.73,
    "scores": {
      "reliability": 5.75,
      "enginePerformance": 5.9,
      "legroom": 9.54,
      "rearSeatWidth": 9.55,
      "headroom": 9.8,
      "bootspace": 8.8,
      "interiorQuality": 9,
      "rideComfort": 9,
      "handlingStability": 7.25,
      "fuelEfficiency": 5,
      "nvhLevels": 7.75,
      "safety": 9.74,
      "groundClearance": 8.5,
      "transmission": 8.3
    },
    "weightedTotal65": 49.49,
    "pctScore": 76.14
  },
  "Seltos NA MT": {
    "name": "Seltos NA MT",
    "brand": "Kia",
    "powerBhp": 113,
    "torqueNm": 144,
    "lengthMm": 4460,
    "widthMm": 1830,
    "heightMm": 1635,
    "wheelbaseMm": 2690,
    "groundClearanceMm": 200,
    "bootSpaceL": 447,
    "engineLabel": "4C NA",
    "txLabel": "MT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.7,
    "cop": 45,
    "scores": {
      "reliability": 9,
      "enginePerformance": 6.01,
      "legroom": 9.22,
      "rearSeatWidth": 9,
      "headroom": 6.1,
      "bootspace": 9.3,
      "interiorQuality": 10,
      "rideComfort": 9,
      "handlingStability": 7.25,
      "fuelEfficiency": 5.25,
      "nvhLevels": 9,
      "safety": 9.62,
      "groundClearance": 8,
      "transmission": 0
    },
    "weightedTotal65": 50.03,
    "pctScore": 76.96
  },
  "Elevate CVT": {
    "name": "Elevate CVT",
    "brand": "Honda",
    "powerBhp": 119,
    "torqueNm": 145,
    "lengthMm": 4312,
    "widthMm": 1790,
    "heightMm": 1650,
    "wheelbaseMm": 2650,
    "groundClearanceMm": 220,
    "bootSpaceL": 458,
    "engineLabel": "4C NA",
    "txLabel": "CVT",
    "ncapRating": "5★ (JNCAP)",
    "aop": 27.52,
    "cop": 42.14,
    "scores": {
      "reliability": 9.25,
      "enginePerformance": 6.69,
      "legroom": 8.38,
      "rearSeatWidth": 7,
      "headroom": 6.8,
      "bootspace": 9.6,
      "interiorQuality": 8.75,
      "rideComfort": 8.5,
      "handlingStability": 8,
      "fuelEfficiency": 5,
      "nvhLevels": 6,
      "safety": 8.85,
      "groundClearance": 10,
      "transmission": 9.3
    },
    "weightedTotal65": 51.45,
    "pctScore": 79.15
  },
  "Sierra Turbo TC": {
    "name": "Sierra Turbo TC",
    "brand": "Tata",
    "powerBhp": 158,
    "torqueNm": 255,
    "lengthMm": 4340,
    "widthMm": 1841,
    "heightMm": 1715,
    "wheelbaseMm": 2730,
    "groundClearanceMm": 205,
    "bootSpaceL": 430,
    "engineLabel": "4C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.14,
    "cop": 44.73,
    "scores": {
      "reliability": 5.75,
      "enginePerformance": 9.51,
      "legroom": 9.54,
      "rearSeatWidth": 9.55,
      "headroom": 9.8,
      "bootspace": 8.8,
      "interiorQuality": 9,
      "rideComfort": 9,
      "handlingStability": 7.25,
      "fuelEfficiency": 3.5,
      "nvhLevels": 7.75,
      "safety": 9.74,
      "groundClearance": 8.5,
      "transmission": 9.7
    },
    "weightedTotal65": 52.21,
    "pctScore": 80.32
  },
  "Seltos NA CVT": {
    "name": "Seltos NA CVT",
    "brand": "Kia",
    "powerBhp": 113,
    "torqueNm": 144,
    "lengthMm": 4460,
    "widthMm": 1830,
    "heightMm": 1635,
    "wheelbaseMm": 2690,
    "groundClearanceMm": 200,
    "bootSpaceL": 447,
    "engineLabel": "4C NA",
    "txLabel": "CVT",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.7,
    "cop": 45,
    "scores": {
      "reliability": 8.5,
      "enginePerformance": 6.01,
      "legroom": 9.22,
      "rearSeatWidth": 9,
      "headroom": 6.1,
      "bootspace": 9.3,
      "interiorQuality": 10,
      "rideComfort": 9,
      "handlingStability": 7.25,
      "fuelEfficiency": 5,
      "nvhLevels": 9,
      "safety": 9.62,
      "groundClearance": 8,
      "transmission": 9.3
    },
    "weightedTotal65": 52.73,
    "pctScore": 81.12
  },
  "Thar Roxx TC": {
    "name": "Thar Roxx TC",
    "brand": "Mahindra",
    "powerBhp": 174,
    "torqueNm": 380,
    "lengthMm": 4428,
    "widthMm": 1870,
    "heightMm": 1923,
    "wheelbaseMm": 2850,
    "groundClearanceMm": 226,
    "bootSpaceL": 447,
    "engineLabel": "4C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.09,
    "cop": 45,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 12.21,
      "legroom": 11.07,
      "rearSeatWidth": 11,
      "headroom": 11,
      "bootspace": 9.3,
      "interiorQuality": 7.5,
      "rideComfort": 8.5,
      "handlingStability": 5,
      "fuelEfficiency": 3,
      "nvhLevels": 6.5,
      "safety": 9.75,
      "groundClearance": 10.6,
      "transmission": 9.7
    },
    "weightedTotal65": 53.06,
    "pctScore": 81.64
  },
  "Duster Turbo DCT": {
    "name": "Duster Turbo DCT",
    "brand": "Renault",
    "powerBhp": 160,
    "torqueNm": 280,
    "lengthMm": 4346,
    "widthMm": 1815,
    "heightMm": 1701,
    "wheelbaseMm": 2657,
    "groundClearanceMm": 212,
    "bootSpaceL": 518,
    "engineLabel": "4C Turbo",
    "txLabel": "DCT wet",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.49,
    "cop": 45,
    "scores": {
      "reliability": 6.75,
      "enginePerformance": 10.02,
      "legroom": 7.74,
      "rearSeatWidth": 8.25,
      "headroom": 9.1,
      "bootspace": 11.5,
      "interiorQuality": 7.5,
      "rideComfort": 9.5,
      "handlingStability": 9.5,
      "fuelEfficiency": 4.25,
      "nvhLevels": 7.75,
      "safety": 9.64,
      "groundClearance": 9.2,
      "transmission": 8.3
    },
    "weightedTotal65": 53.64,
    "pctScore": 82.52
  },
  "Seltos Turbo DCT": {
    "name": "Seltos Turbo DCT",
    "brand": "Kia",
    "powerBhp": 158,
    "torqueNm": 253,
    "lengthMm": 4460,
    "widthMm": 1830,
    "heightMm": 1635,
    "wheelbaseMm": 2690,
    "groundClearanceMm": 200,
    "bootSpaceL": 447,
    "engineLabel": "4C Turbo",
    "txLabel": "DCT dry",
    "ncapRating": "5★ (BNCAP)",
    "aop": 31.7,
    "cop": 45,
    "scores": {
      "reliability": 7.25,
      "enginePerformance": 9.48,
      "legroom": 9.22,
      "rearSeatWidth": 9,
      "headroom": 6.1,
      "bootspace": 9.3,
      "interiorQuality": 10,
      "rideComfort": 9,
      "handlingStability": 7.75,
      "fuelEfficiency": 4.5,
      "nvhLevels": 9,
      "safety": 9.62,
      "groundClearance": 8,
      "transmission": 7.3
    },
    "weightedTotal65": 54.72,
    "pctScore": 84.18
  },
  "Harrier Turbo TC": {
    "name": "Harrier Turbo TC",
    "brand": "Tata",
    "powerBhp": 168,
    "torqueNm": 280,
    "lengthMm": 4605,
    "widthMm": 1922,
    "heightMm": 1718,
    "wheelbaseMm": 2741,
    "groundClearanceMm": 205,
    "bootSpaceL": 445,
    "engineLabel": "4C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.08,
    "cop": 44.54,
    "scores": {
      "reliability": 5.75,
      "enginePerformance": 10.24,
      "legroom": 10.13,
      "rearSeatWidth": 13.6,
      "headroom": 9.9,
      "bootspace": 9.2,
      "interiorQuality": 8.75,
      "rideComfort": 9,
      "handlingStability": 8.75,
      "fuelEfficiency": 3,
      "nvhLevels": 8.75,
      "safety": 9.53,
      "groundClearance": 8.5,
      "transmission": 9.7
    },
    "weightedTotal65": 54.94,
    "pctScore": 84.53
  },
  "Duster Hybrid": {
    "name": "Duster Hybrid",
    "brand": "Renault",
    "powerBhp": 160,
    "torqueNm": 208,
    "lengthMm": 4346,
    "widthMm": 1815,
    "heightMm": 1701,
    "wheelbaseMm": 2657,
    "groundClearanceMm": 212,
    "bootSpaceL": 518,
    "engineLabel": "Hybrid",
    "txLabel": "Hybrid",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.49,
    "cop": 45,
    "scores": {
      "reliability": 7.25,
      "enginePerformance": 8.97,
      "legroom": 7.74,
      "rearSeatWidth": 8.25,
      "headroom": 9.1,
      "bootspace": 11.5,
      "interiorQuality": 7.5,
      "rideComfort": 9.5,
      "handlingStability": 9.5,
      "fuelEfficiency": 7.75,
      "nvhLevels": 8,
      "safety": 9.64,
      "groundClearance": 9.2,
      "transmission": 10
    },
    "weightedTotal65": 55.79,
    "pctScore": 85.84
  },
  "7XO Turbo TC": {
    "name": "7XO Turbo TC",
    "brand": "Mahindra",
    "powerBhp": 200,
    "torqueNm": 380,
    "lengthMm": 4695,
    "widthMm": 1890,
    "heightMm": 1755,
    "wheelbaseMm": 2750,
    "groundClearanceMm": 200,
    "bootSpaceL": 600,
    "engineLabel": "4C Turbo",
    "txLabel": "TC",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.76,
    "cop": 44.97,
    "scores": {
      "reliability": 6.5,
      "enginePerformance": 12.94,
      "legroom": 9.64,
      "rearSeatWidth": 12,
      "headroom": 11,
      "bootspace": 14.1,
      "interiorQuality": 9,
      "rideComfort": 9.5,
      "handlingStability": 8.25,
      "fuelEfficiency": 3,
      "nvhLevels": 9,
      "safety": 9.69,
      "groundClearance": 8,
      "transmission": 9.7
    },
    "weightedTotal65": 58.51,
    "pctScore": 90.01
  },
  "Hycross Hybrid eCVT": {
    "name": "Hycross Hybrid eCVT",
    "brand": "Toyota",
    "powerBhp": 200,
    "torqueNm": 206,
    "lengthMm": 4755,
    "widthMm": 1845,
    "heightMm": 1790,
    "wheelbaseMm": 2850,
    "groundClearanceMm": 185,
    "bootSpaceL": 600,
    "engineLabel": "Hybrid",
    "txLabel": "Hybrid",
    "ncapRating": "5★ (BNCAP)",
    "aop": 30.47,
    "cop": 45,
    "scores": {
      "reliability": 10,
      "enginePerformance": 10.06,
      "legroom": 10.96,
      "rearSeatWidth": 9.75,
      "headroom": 11,
      "bootspace": 14.1,
      "interiorQuality": 8.25,
      "rideComfort": 9.25,
      "handlingStability": 7.5,
      "fuelEfficiency": 8.5,
      "nvhLevels": 9.25,
      "safety": 9.64,
      "groundClearance": 6.5,
      "transmission": 10
    },
    "weightedTotal65": 60.53,
    "pctScore": 93.13
  }
};

export const VERIFIED_CORE_BASE_BY_CAR_ID: Record<string, CarModel["coreBase"]> = {
  "punch-ev": {
    "reliability": 6.5,
    "legroom": 5.52,
    "rearSeatWidth": 4.6,
    "headroom": 5.6,
    "bootspace": 6.8,
    "interiorQuality": 6,
    "rideComfort": 6.25,
    "handlingStability": 6.25,
    "nvhLevels": 8.5,
    "safety": 9.75,
    "groundClearance": 7.5
  },
  "nexon-ev": {
    "reliability": 6.5,
    "legroom": 6.47,
    "rearSeatWidth": 7.6,
    "headroom": 5.7,
    "bootspace": 6.3,
    "interiorQuality": 6.75,
    "rideComfort": 7,
    "handlingStability": 7.25,
    "nvhLevels": 9,
    "safety": 9.52,
    "groundClearance": 7
  },
  "syros-ev": {
    "reliability": 9,
    "legroom": 6.89,
    "rearSeatWidth": 7.75,
    "headroom": 7.7,
    "bootspace": 7.5,
    "interiorQuality": 9,
    "rideComfort": 5.75,
    "handlingStability": 5,
    "nvhLevels": 9,
    "safety": 9.29,
    "groundClearance": 7.7
  },
  "3xo-ev": {
    "reliability": 7.25,
    "legroom": 7.68,
    "rearSeatWidth": 8.55,
    "headroom": 6.7,
    "bootspace": 4.5,
    "interiorQuality": 8.25,
    "rideComfort": 7.5,
    "handlingStability": 8.25,
    "nvhLevels": 9,
    "safety": 9.43,
    "groundClearance": 7
  },
  "magnite": {
    "reliability": 7,
    "legroom": 6.49,
    "rearSeatWidth": 5.4,
    "headroom": 3.3,
    "bootspace": 5.8,
    "interiorQuality": 4.5,
    "rideComfort": 6.25,
    "handlingStability": 5.5,
    "nvhLevels": 4.75,
    "safety": 7.95,
    "groundClearance": 8.5
  },
  "punch": {
    "reliability": 5.75,
    "legroom": 5.51,
    "rearSeatWidth": 4.6,
    "headroom": 5.2,
    "bootspace": 6.8,
    "interiorQuality": 5.5,
    "rideComfort": 6.75,
    "handlingStability": 6.25,
    "nvhLevels": 4,
    "safety": 9.66,
    "groundClearance": 7.3
  },
  "nexon": {
    "reliability": 5.5,
    "legroom": 6.31,
    "rearSeatWidth": 7.7,
    "headroom": 5.5,
    "bootspace": 7.3,
    "interiorQuality": 6.75,
    "rideComfort": 7.75,
    "handlingStability": 7.25,
    "nvhLevels": 5.5,
    "safety": 9.34,
    "groundClearance": 8.8
  },
  "sonet": {
    "reliability": 6.75,
    "legroom": 6.32,
    "rearSeatWidth": 7,
    "headroom": 6.5,
    "bootspace": 7.3,
    "interiorQuality": 8.5,
    "rideComfort": 5.5,
    "handlingStability": 6.5,
    "nvhLevels": 7.25,
    "safety": 4.32,
    "groundClearance": 8.5
  },
  "3xo": {
    "reliability": 6.5,
    "legroom": 7.68,
    "rearSeatWidth": 8.55,
    "headroom": 6.7,
    "bootspace": 4.5,
    "interiorQuality": 7.5,
    "rideComfort": 7.75,
    "handlingStability": 8.25,
    "nvhLevels": 7.25,
    "safety": 9.43,
    "groundClearance": 8.1
  },
  "venue": {
    "reliability": 6.75,
    "legroom": 6.61,
    "rearSeatWidth": 7.5,
    "headroom": 7.5,
    "bootspace": 7,
    "interiorQuality": 8.5,
    "rideComfort": 5.5,
    "handlingStability": 6.5,
    "nvhLevels": 7.5,
    "safety": 9.47,
    "groundClearance": 7
  },
  "brezza": {
    "reliability": 9.75,
    "legroom": 6.49,
    "rearSeatWidth": 7,
    "headroom": 8.4,
    "bootspace": 5.6,
    "interiorQuality": 5.25,
    "rideComfort": 6.75,
    "handlingStability": 6.5,
    "nvhLevels": 7.75,
    "safety": 8.71,
    "groundClearance": 8
  },
  "grand-vitara": {
    "reliability": 9.75,
    "legroom": 7.98,
    "rearSeatWidth": 7.25,
    "headroom": 6.6,
    "bootspace": 7,
    "interiorQuality": 5.5,
    "rideComfort": 8.25,
    "handlingStability": 6.25,
    "nvhLevels": 6.25,
    "safety": 8.71,
    "groundClearance": 8.8
  },
  "kylaq": {
    "reliability": 6.75,
    "legroom": 7.23,
    "rearSeatWidth": 6.65,
    "headroom": 5.4,
    "bootspace": 6.6,
    "interiorQuality": 7.5,
    "rideComfort": 7.25,
    "handlingStability": 9,
    "nvhLevels": 7,
    "safety": 9.96,
    "groundClearance": 6.9
  },
  "sierra": {
    "reliability": 6.5,
    "legroom": 9.54,
    "rearSeatWidth": 9.55,
    "headroom": 9.8,
    "bootspace": 8.8,
    "interiorQuality": 9,
    "rideComfort": 9,
    "handlingStability": 7.25,
    "nvhLevels": 7.75,
    "safety": 9.74,
    "groundClearance": 8.5
  },
  "kushaq": {
    "reliability": 7,
    "legroom": 8.6,
    "rearSeatWidth": 5.5,
    "headroom": 5.1,
    "bootspace": 7.3,
    "interiorQuality": 9,
    "rideComfort": 8,
    "handlingStability": 9.75,
    "nvhLevels": 8.5,
    "safety": 9.96,
    "groundClearance": 6.8
  },
  "duster": {
    "reliability": 7,
    "legroom": 7.74,
    "rearSeatWidth": 8.25,
    "headroom": 9.1,
    "bootspace": 11.5,
    "interiorQuality": 7.5,
    "rideComfort": 9.5,
    "handlingStability": 9.5,
    "nvhLevels": 7.75,
    "safety": 9.64,
    "groundClearance": 9.2
  },
  "victoris": {
    "reliability": 9.75,
    "legroom": 7.98,
    "rearSeatWidth": 7.25,
    "headroom": 7.1,
    "bootspace": 9,
    "interiorQuality": 7,
    "rideComfort": 8.25,
    "handlingStability": 6.25,
    "nvhLevels": 7,
    "safety": 8.95,
    "groundClearance": 9
  },
  "seltos": {
    "reliability": 9,
    "legroom": 9.22,
    "rearSeatWidth": 9,
    "headroom": 6.1,
    "bootspace": 9.3,
    "interiorQuality": 10,
    "rideComfort": 9,
    "handlingStability": 7.25,
    "nvhLevels": 9,
    "safety": 9.62,
    "groundClearance": 8
  },
  "elevate": {
    "reliability": 9.25,
    "legroom": 8.38,
    "rearSeatWidth": 7,
    "headroom": 6.8,
    "bootspace": 9.6,
    "interiorQuality": 8.75,
    "rideComfort": 8.5,
    "handlingStability": 8,
    "nvhLevels": 6,
    "safety": 8.85,
    "groundClearance": 10
  },
  "thar-roxx": {
    "reliability": 6.5,
    "legroom": 11.07,
    "rearSeatWidth": 11,
    "headroom": 11,
    "bootspace": 9.3,
    "interiorQuality": 7.5,
    "rideComfort": 8.5,
    "handlingStability": 5,
    "nvhLevels": 6.5,
    "safety": 9.75,
    "groundClearance": 10.6
  },
  "harrier": {
    "reliability": 5.75,
    "legroom": 10.13,
    "rearSeatWidth": 13.6,
    "headroom": 9.9,
    "bootspace": 9.2,
    "interiorQuality": 8.75,
    "rideComfort": 9,
    "handlingStability": 8.75,
    "nvhLevels": 8.75,
    "safety": 9.53,
    "groundClearance": 8.5
  },
  "7xo": {
    "reliability": 6.5,
    "legroom": 9.64,
    "rearSeatWidth": 12,
    "headroom": 11,
    "bootspace": 14.1,
    "interiorQuality": 9,
    "rideComfort": 9.5,
    "handlingStability": 8.25,
    "nvhLevels": 9,
    "safety": 9.69,
    "groundClearance": 8
  },
  "hycross": {
    "reliability": 10,
    "legroom": 10.96,
    "rearSeatWidth": 9.75,
    "headroom": 11,
    "bootspace": 14.1,
    "interiorQuality": 8.25,
    "rideComfort": 9.25,
    "handlingStability": 7.5,
    "nvhLevels": 9.25,
    "safety": 9.64,
    "groundClearance": 6.5
  }
};

export const VERIFIED_DIMS_BY_CAR_ID: Record<string, { dimensionsMm: NonNullable<CarModel["dimensionsMm"]>; groundClearanceMm: number; bootSpaceL: number; ncapRating: string }> = {
  "punch-ev": {
    "dimensionsMm": {
      "length": 3880,
      "width": 1742,
      "height": 1622,
      "wheelbase": 2445
    },
    "groundClearanceMm": 195,
    "bootSpaceL": 366,
    "ncapRating": "5★ (BNCAP) (31.09/45)"
  },
  "nexon-ev": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1802,
      "height": 1625,
      "wheelbase": 2498
    },
    "groundClearanceMm": 190,
    "bootSpaceL": 350,
    "ncapRating": "5★ (BNCAP) (29.86/44.95)"
  },
  "syros-ev": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1805,
      "height": 1670,
      "wheelbase": 2550
    },
    "groundClearanceMm": 197,
    "bootSpaceL": 390,
    "ncapRating": "5★ (BNCAP) (30.21/44.42)"
  },
  "3xo-ev": {
    "dimensionsMm": {
      "length": 3990,
      "width": 1821,
      "height": 1647,
      "wheelbase": 2600
    },
    "groundClearanceMm": 190,
    "bootSpaceL": 295,
    "ncapRating": "5★ (BNCAP) (29.36/45)"
  },
  "magnite": {
    "dimensionsMm": {
      "length": 3994,
      "width": 1758,
      "height": 1572,
      "wheelbase": 2500
    },
    "groundClearanceMm": 205,
    "bootSpaceL": 336,
    "ncapRating": "5★ Adult / 3★ Child (GNCAP) (30.41/33.64)"
  },
  "punch": {
    "dimensionsMm": {
      "length": 3876,
      "width": 1742,
      "height": 1615,
      "wheelbase": 2445
    },
    "groundClearanceMm": 193,
    "bootSpaceL": 366,
    "ncapRating": "5★ (BNCAP) (30.58/45)"
  },
  "nexon": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1804,
      "height": 1620,
      "wheelbase": 2498
    },
    "groundClearanceMm": 208,
    "bootSpaceL": 382,
    "ncapRating": "5★ (BNCAP) (29.41/43.83)"
  },
  "sonet": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1790,
      "height": 1642,
      "wheelbase": 2500
    },
    "groundClearanceMm": 205,
    "bootSpaceL": 385,
    "ncapRating": "1★ Adult / 3★ Child (GNCAP) (21.29/28.57)"
  },
  "3xo": {
    "dimensionsMm": {
      "length": 3990,
      "width": 1821,
      "height": 1647,
      "wheelbase": 2600
    },
    "groundClearanceMm": 201,
    "bootSpaceL": 295,
    "ncapRating": "5★ (BNCAP) (29.36/45)"
  },
  "venue": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1800,
      "height": 1665,
      "wheelbase": 2520
    },
    "groundClearanceMm": 190,
    "bootSpaceL": 375,
    "ncapRating": "5★ (BNCAP) (31.15/44.46)"
  },
  "brezza": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1790,
      "height": 1685,
      "wheelbase": 2500
    },
    "groundClearanceMm": 200,
    "bootSpaceL": 328,
    "ncapRating": "5★ (BNCAP) (30.41/43)"
  },
  "grand-vitara": {
    "dimensionsMm": {
      "length": 4345,
      "width": 1795,
      "height": 1645,
      "wheelbase": 2600
    },
    "groundClearanceMm": 208,
    "bootSpaceL": 373,
    "ncapRating": "Untested (30.41/43)"
  },
  "kylaq": {
    "dimensionsMm": {
      "length": 3995,
      "width": 1783,
      "height": 1619,
      "wheelbase": 2566
    },
    "groundClearanceMm": 189,
    "bootSpaceL": 360,
    "ncapRating": "5★ (BNCAP) (30.88/45)"
  },
  "sierra": {
    "dimensionsMm": {
      "length": 4340,
      "width": 1841,
      "height": 1715,
      "wheelbase": 2730
    },
    "groundClearanceMm": 205,
    "bootSpaceL": 430,
    "ncapRating": "5★ (BNCAP) (31.14/44.73)"
  },
  "kushaq": {
    "dimensionsMm": {
      "length": 4229,
      "width": 1760,
      "height": 1612,
      "wheelbase": 2651
    },
    "groundClearanceMm": 188,
    "bootSpaceL": 385,
    "ncapRating": "5★ (GNCAP) (30.88/45)"
  },
  "duster": {
    "dimensionsMm": {
      "length": 4346,
      "width": 1815,
      "height": 1701,
      "wheelbase": 2657
    },
    "groundClearanceMm": 212,
    "bootSpaceL": 518,
    "ncapRating": "5★ (BNCAP) (30.49/45)"
  },
  "victoris": {
    "dimensionsMm": {
      "length": 4360,
      "width": 1795,
      "height": 1655,
      "wheelbase": 2600
    },
    "groundClearanceMm": 210,
    "bootSpaceL": 439,
    "ncapRating": "5★ (BNCAP) (31.66/43)"
  },
  "seltos": {
    "dimensionsMm": {
      "length": 4460,
      "width": 1830,
      "height": 1635,
      "wheelbase": 2690
    },
    "groundClearanceMm": 200,
    "bootSpaceL": 447,
    "ncapRating": "5★ (BNCAP) (31.7/45)"
  },
  "elevate": {
    "dimensionsMm": {
      "length": 4312,
      "width": 1790,
      "height": 1650,
      "wheelbase": 2650
    },
    "groundClearanceMm": 220,
    "bootSpaceL": 458,
    "ncapRating": "5★ (JNCAP) (27.52/42.14)"
  },
  "thar-roxx": {
    "dimensionsMm": {
      "length": 4428,
      "width": 1870,
      "height": 1923,
      "wheelbase": 2850
    },
    "groundClearanceMm": 226,
    "bootSpaceL": 447,
    "ncapRating": "5★ (BNCAP) (31.09/45)"
  },
  "harrier": {
    "dimensionsMm": {
      "length": 4605,
      "width": 1922,
      "height": 1718,
      "wheelbase": 2741
    },
    "groundClearanceMm": 205,
    "bootSpaceL": 445,
    "ncapRating": "5★ (BNCAP) (30.08/44.54)"
  },
  "7xo": {
    "dimensionsMm": {
      "length": 4695,
      "width": 1890,
      "height": 1755,
      "wheelbase": 2750
    },
    "groundClearanceMm": 200,
    "bootSpaceL": 600,
    "ncapRating": "5★ (BNCAP) (30.76/44.97)"
  },
  "hycross": {
    "dimensionsMm": {
      "length": 4755,
      "width": 1845,
      "height": 1790,
      "wheelbase": 2850
    },
    "groundClearanceMm": 185,
    "bootSpaceL": 600,
    "ncapRating": "5★ (BNCAP) (30.47/45)"
  }
};

export const NEW_VERIFIED_CAR_MODELS: CarModel[] = [
  {
    "id": "3xo-ev",
    "name": "3XO EV",
    "brand": "Mahindra",
    "primarySegment": "EV",
    "segments": [
      "EV",
      "Sub-Compact SUV"
    ],
    "bodyStyle": "Electric Sub-Compact SUV",
    "groundClearanceMm": 190,
    "bootSpaceL": 295,
    "seatingCapacity": 5,
    "ncapRating": "5★ (BNCAP) (29.36/45)",
    "dimensionsMm": {
      "length": 3990,
      "width": 1821,
      "height": 1647,
      "wheelbase": 2600
    },
    "coreBase": {
      "reliability": 7.25,
      "legroom": 7.68,
      "rearSeatWidth": 8.55,
      "headroom": 6.7,
      "bootspace": 4.5,
      "interiorQuality": 8.25,
      "rideComfort": 7.5,
      "handlingStability": 8.25,
      "nvhLevels": 9,
      "safety": 9.43,
      "groundClearance": 7
    },
    "summary": "Electric Mahindra 3XO with strong 150 bhp / 310 Nm punch, high cabin width, and 5-star BNCAP safety."
  },
  {
    "id": "kushaq",
    "name": "Kushaq",
    "brand": "Skoda",
    "primarySegment": "Compact/Midsize SUV",
    "segments": [
      "Compact/Midsize SUV"
    ],
    "bodyStyle": "Mid-Size SUV",
    "groundClearanceMm": 188,
    "bootSpaceL": 385,
    "seatingCapacity": 5,
    "ncapRating": "5★ (GNCAP) (30.88/45)",
    "dimensionsMm": {
      "length": 4229,
      "width": 1760,
      "height": 1612,
      "wheelbase": 2651
    },
    "coreBase": {
      "reliability": 7,
      "legroom": 8.6,
      "rearSeatWidth": 5.5,
      "headroom": 5.1,
      "bootspace": 7.3,
      "interiorQuality": 9,
      "rideComfort": 8,
      "handlingStability": 9.75,
      "nvhLevels": 8.5,
      "safety": 9.96,
      "groundClearance": 6.8
    },
    "summary": "Driver-focused German-engineered SUV with standout high-speed stability and 5-star GNCAP build."
  },
  {
    "id": "harrier",
    "name": "Harrier",
    "brand": "Tata",
    "primarySegment": "Compact/Midsize SUV",
    "segments": [
      "Compact/Midsize SUV"
    ],
    "bodyStyle": "Large 5-Seater SUV",
    "groundClearanceMm": 205,
    "bootSpaceL": 445,
    "seatingCapacity": 5,
    "ncapRating": "5★ (BNCAP) (30.08/44.54)",
    "dimensionsMm": {
      "length": 4605,
      "width": 1922,
      "height": 1718,
      "wheelbase": 2741
    },
    "coreBase": {
      "reliability": 5.75,
      "legroom": 10.13,
      "rearSeatWidth": 13.6,
      "headroom": 9.9,
      "bootspace": 9.2,
      "interiorQuality": 8.75,
      "rideComfort": 9,
      "handlingStability": 8.75,
      "nvhLevels": 8.75,
      "safety": 9.53,
      "groundClearance": 8.5
    },
    "summary": "Commanding road presence, class-leading rear width, plush highway ride, and 5-star BNCAP structure."
  }
];

export const VERIFIED_VARIANTS: CarVariant[] = [
  {
    "id": "v-punch-ev-40-empowered",
    "carId": "punch-ev",
    "variantName": "40 Empowered",
    "fullName": "Punch EV 40 Empowered",
    "onRoadPriceLakhs": 13.33,
    "priceBracket": "13-14L",
    "powertrain": "EV",
    "powerBhp": 127,
    "torqueNm": 154,
    "batteryKwh": 40,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Punch EV 40",
    "enginePerformanceScore": 7.08,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Punch EV 40",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 7.08,
        "legroom": 5.52,
        "rearSeatWidth": 4.6,
        "headroom": 5.6,
        "bootspace": 6.8,
        "interiorQuality": 6,
        "rideComfort": 6.25,
        "handlingStability": 6.25,
        "fuelEfficiency": 9,
        "nvhLevels": 8.5,
        "safety": 9.75,
        "groundClearance": 7.5,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 7,
          "weighted": 105,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 8,
          "weighted": 48,
          "maxWeight": 6,
          "statusLabel": "Included (8/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 45.72,
      "sheetCorePct": 70.33,
      "sheetMustHave30": 22.48,
      "sheetMustHavePct": 74.93,
      "sheetFeelGood20": 2.82,
      "sheetFeelGoodPct": 14.1,
      "sheetTotal70": 65.63,
      "sheetTotal65": 65.86,
      "sheetTrend70": 1.54,
      "sheetTrend65": 2.11,
      "sheetVfmPct": 98.82
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-punch-ev-40-empowered-plus-s",
    "carId": "punch-ev",
    "variantName": "40 Empowered+S",
    "fullName": "Punch EV 40 Empowered+S",
    "onRoadPriceLakhs": 13.64,
    "priceBracket": "13-14L",
    "powertrain": "EV",
    "powerBhp": 127,
    "torqueNm": 154,
    "batteryKwh": 40,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Punch EV 40",
    "enginePerformanceScore": 7.08,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Punch EV 40",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 7.08,
        "legroom": 5.52,
        "rearSeatWidth": 4.6,
        "headroom": 5.6,
        "bootspace": 6.8,
        "interiorQuality": 6,
        "rideComfort": 6.25,
        "handlingStability": 6.25,
        "fuelEfficiency": 9,
        "nvhLevels": 8.5,
        "safety": 9.75,
        "groundClearance": 7.5,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 7,
          "weighted": 105,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 8,
          "weighted": 48,
          "maxWeight": 6,
          "statusLabel": "Included (8/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 8,
          "weighted": 56,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (8/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (10/10)"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 45.72,
      "sheetCorePct": 70.33,
      "sheetMustHave30": 23.68,
      "sheetMustHavePct": 78.93,
      "sheetFeelGood20": 9.26,
      "sheetFeelGoodPct": 46.3,
      "sheetTotal70": 69.65,
      "sheetTotal65": 70.08,
      "sheetTrend70": 4.74,
      "sheetTrend65": 5.48,
      "sheetVfmPct": 102.76
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-nexon-ev-45-creative",
    "carId": "nexon-ev",
    "variantName": "45 Creative",
    "fullName": "Nexon EV 45 Creative",
    "onRoadPriceLakhs": 15.03,
    "priceBracket": "15-16L",
    "powertrain": "EV",
    "powerBhp": 145,
    "torqueNm": 215,
    "batteryKwh": 45,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Nexon EV 45",
    "enginePerformanceScore": 8.68,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Nexon EV 45",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 8.68,
        "legroom": 6.47,
        "rearSeatWidth": 7.6,
        "headroom": 5.7,
        "bootspace": 6.3,
        "interiorQuality": 6.75,
        "rideComfort": 7,
        "handlingStability": 7.25,
        "fuelEfficiency": 10,
        "nvhLevels": 9,
        "safety": 9.52,
        "groundClearance": 7,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 50.38,
      "sheetCorePct": 77.5,
      "sheetMustHave30": 12,
      "sheetMustHavePct": 40,
      "sheetFeelGood20": 1.7,
      "sheetFeelGoodPct": 8.5,
      "sheetTotal70": 63.1,
      "sheetTotal65": 61.23,
      "sheetTrend70": -5.29,
      "sheetTrend65": -6.96,
      "sheetVfmPct": 81.48
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-nexon-ev-45-fearless",
    "carId": "nexon-ev",
    "variantName": "45 Fearless",
    "fullName": "Nexon EV 45 Fearless",
    "onRoadPriceLakhs": 16.05,
    "priceBracket": "16-17L",
    "powertrain": "EV",
    "powerBhp": 145,
    "torqueNm": 215,
    "batteryKwh": 45,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Nexon EV 45",
    "enginePerformanceScore": 8.68,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Nexon EV 45",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 8.68,
        "legroom": 6.47,
        "rearSeatWidth": 7.6,
        "headroom": 5.7,
        "bootspace": 6.3,
        "interiorQuality": 6.75,
        "rideComfort": 7,
        "handlingStability": 7.25,
        "fuelEfficiency": 10,
        "nvhLevels": 9,
        "safety": 9.52,
        "groundClearance": 7,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 7,
          "weighted": 105,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (9/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 50.38,
      "sheetCorePct": 77.5,
      "sheetMustHave30": 19.92,
      "sheetMustHavePct": 66.4,
      "sheetFeelGood20": 2.2,
      "sheetFeelGoodPct": 11,
      "sheetTotal70": 68.63,
      "sheetTotal65": 68.08,
      "sheetTrend70": -2.11,
      "sheetTrend65": -2.54,
      "sheetVfmPct": 84.84
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-syros-ev-42-htk",
    "carId": "syros-ev",
    "variantName": "42 HTK",
    "fullName": "Syros EV 42 HTK",
    "onRoadPriceLakhs": 14.33,
    "priceBracket": "14-15L",
    "powertrain": "EV",
    "powerBhp": 135,
    "torqueNm": 255,
    "batteryKwh": 42,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Syros EV 42",
    "enginePerformanceScore": 9.12,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Syros EV 42",
      "core": {
        "reliability": 9,
        "enginePerformance": 9.12,
        "legroom": 6.89,
        "rearSeatWidth": 7.75,
        "headroom": 7.7,
        "bootspace": 7.5,
        "interiorQuality": 9,
        "rideComfort": 5.75,
        "handlingStability": 5,
        "fuelEfficiency": 10,
        "nvhLevels": 9,
        "safety": 9.29,
        "groundClearance": 7.7,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 7.5,
          "weighted": 112.5,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7.5/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 53.05,
      "sheetCorePct": 81.62,
      "sheetMustHave30": 17.165,
      "sheetMustHavePct": 57.22,
      "sheetFeelGood20": 3.32,
      "sheetFeelGoodPct": 16.6,
      "sheetTotal70": 70.24,
      "sheetTotal65": 69.02,
      "sheetTrend70": 3.56,
      "sheetTrend65": 2.59,
      "sheetVfmPct": 96.32
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-3xo-ev-39-ax5",
    "carId": "3xo-ev",
    "variantName": "39 AX5",
    "fullName": "3XO EV 39 AX5",
    "onRoadPriceLakhs": 14.89,
    "priceBracket": "14-15L",
    "powertrain": "EV",
    "powerBhp": 150,
    "torqueNm": 310,
    "batteryKwh": 39,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "3XO EV 39",
    "enginePerformanceScore": 10.53,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "3XO EV 39",
      "core": {
        "reliability": 7.25,
        "enginePerformance": 10.53,
        "legroom": 7.68,
        "rearSeatWidth": 8.55,
        "headroom": 6.7,
        "bootspace": 4.5,
        "interiorQuality": 8.25,
        "rideComfort": 7.5,
        "handlingStability": 8.25,
        "fuelEfficiency": 9,
        "nvhLevels": 9,
        "safety": 9.43,
        "groundClearance": 7,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 7,
          "weighted": 105,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 54.61,
      "sheetCorePct": 84.01,
      "sheetMustHave30": 22.3,
      "sheetMustHavePct": 74.33,
      "sheetFeelGood20": 5.7,
      "sheetFeelGoodPct": 28.5,
      "sheetTotal70": 76.52,
      "sheetTotal65": 76.04,
      "sheetTrend70": 8.47,
      "sheetTrend65": 8.19,
      "sheetVfmPct": 102.14
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-nexon-ev-45-empowered",
    "carId": "nexon-ev",
    "variantName": "45 Empowered",
    "fullName": "Nexon EV 45 Empowered",
    "onRoadPriceLakhs": 17.07,
    "priceBracket": "17-18L",
    "powertrain": "EV",
    "powerBhp": 145,
    "torqueNm": 215,
    "batteryKwh": 45,
    "transmission": "EV",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Nexon EV 45",
    "enginePerformanceScore": 8.68,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Nexon EV 45",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 8.68,
        "legroom": 6.47,
        "rearSeatWidth": 7.6,
        "headroom": 5.7,
        "bootspace": 6.3,
        "interiorQuality": 6.75,
        "rideComfort": 7,
        "handlingStability": 7.25,
        "fuelEfficiency": 10,
        "nvhLevels": 9,
        "safety": 9.52,
        "groundClearance": 7,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 50.38,
      "sheetCorePct": 77.5,
      "sheetMustHave30": 27.84,
      "sheetMustHavePct": 92.8,
      "sheetFeelGood20": 6.9,
      "sheetFeelGoodPct": 34.5,
      "sheetTotal70": 76.26,
      "sheetTotal65": 77.03,
      "sheetTrend70": 3.31,
      "sheetTrend65": 4.13,
      "sheetVfmPct": 90.26
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-punch-na-amt-adventure",
    "carId": "punch",
    "variantName": "NA AMT Adventure",
    "fullName": "Punch NA AMT Adventure",
    "onRoadPriceLakhs": 9.63,
    "priceBracket": "9-10L",
    "powertrain": "NA Petrol",
    "powerBhp": 87,
    "torqueNm": 115,
    "transmission": "AMT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Punch NA AMT",
    "enginePerformanceScore": 4.01,
    "transmissionScore": 5,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Punch NA AMT",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 4.01,
        "legroom": 5.51,
        "rearSeatWidth": 4.6,
        "headroom": 5.2,
        "bootspace": 6.8,
        "interiorQuality": 5.5,
        "rideComfort": 6.75,
        "handlingStability": 6.25,
        "fuelEfficiency": 5.25,
        "nvhLevels": 4,
        "safety": 9.66,
        "groundClearance": 7.3,
        "transmission": 5
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 3,
          "weighted": 45,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (3/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 5,
          "weighted": 40,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (5/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 8,
          "weighted": 48,
          "maxWeight": 6,
          "statusLabel": "Included (8/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 8,
          "weighted": 40,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (8/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 36.51,
      "sheetCorePct": 56.17,
      "sheetMustHave30": 19.93,
      "sheetMustHavePct": 66.43,
      "sheetFeelGood20": 1.92,
      "sheetFeelGoodPct": 9.6,
      "sheetTotal70": 53.56,
      "sheetTotal65": 54.08,
      "sheetTrend70": 1.12,
      "sheetTrend65": 2.36,
      "sheetVfmPct": 112.32
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-3xo-mpfi-mt-revx-m",
    "carId": "3xo",
    "variantName": "mPFI MT RevX M",
    "fullName": "3XO mPFI MT RevX M",
    "onRoadPriceLakhs": 9.9,
    "priceBracket": "9-10L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 110,
    "torqueNm": 200,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "3XO mPFI MT",
    "enginePerformanceScore": 6.93,
    "transmissionScore": 0,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "3XO mPFI MT",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 6.93,
        "legroom": 7.68,
        "rearSeatWidth": 8.55,
        "headroom": 6.7,
        "bootspace": 4.5,
        "interiorQuality": 7.5,
        "rideComfort": 7.75,
        "handlingStability": 8.25,
        "fuelEfficiency": 4.75,
        "nvhLevels": 7.25,
        "safety": 9.43,
        "groundClearance": 8.1,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 44.18,
      "sheetCorePct": 67.97,
      "sheetMustHave30": 9.84,
      "sheetMustHavePct": 32.8,
      "sheetFeelGood20": 3.92,
      "sheetFeelGoodPct": 19.6,
      "sheetTotal70": 56.1,
      "sheetTotal65": 54.34,
      "sheetTrend70": 2.67,
      "sheetTrend65": 1.59,
      "sheetVfmPct": 109.78
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-punch-na-amt-accomplished",
    "carId": "punch",
    "variantName": "NA AMT Accomplished",
    "fullName": "Punch NA AMT Accomplished",
    "onRoadPriceLakhs": 10.41,
    "priceBracket": "10-11L",
    "powertrain": "NA Petrol",
    "powerBhp": 87,
    "torqueNm": 115,
    "transmission": "AMT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Punch NA AMT",
    "enginePerformanceScore": 4.01,
    "transmissionScore": 5,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Punch NA AMT",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 4.01,
        "legroom": 5.51,
        "rearSeatWidth": 4.6,
        "headroom": 5.2,
        "bootspace": 6.8,
        "interiorQuality": 5.5,
        "rideComfort": 6.75,
        "handlingStability": 6.25,
        "fuelEfficiency": 5.25,
        "nvhLevels": 4,
        "safety": 9.66,
        "groundClearance": 7.3,
        "transmission": 5
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 7.75,
          "weighted": 116.25,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7.75/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 8,
          "weighted": 48,
          "maxWeight": 6,
          "statusLabel": "Included (8/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 8,
          "weighted": 40,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (8/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Extended Thigh Support"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 8,
          "weighted": 24,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (8/10)"
        }
      },
      "sheetCore65": 36.51,
      "sheetCorePct": 56.17,
      "sheetMustHave30": 22.3825,
      "sheetMustHavePct": 74.61,
      "sheetFeelGood20": 2.66,
      "sheetFeelGoodPct": 13.3,
      "sheetTotal70": 55.57,
      "sheetTotal65": 56.49,
      "sheetTrend70": 0.34,
      "sheetTrend65": 1.89,
      "sheetVfmPct": 108.54
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-magnite-turbo-mt-tekna",
    "carId": "magnite",
    "variantName": "Turbo MT Tekna",
    "fullName": "Magnite Turbo MT Tekna",
    "onRoadPriceLakhs": 10.98,
    "priceBracket": "10-11L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 99,
    "torqueNm": 152,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Magnite Turbo MT",
    "enginePerformanceScore": 5.76,
    "transmissionScore": 0,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Magnite Turbo MT",
      "core": {
        "reliability": 7,
        "enginePerformance": 5.76,
        "legroom": 6.49,
        "rearSeatWidth": 5.4,
        "headroom": 3.3,
        "bootspace": 5.8,
        "interiorQuality": 4.5,
        "rideComfort": 6.25,
        "handlingStability": 5.5,
        "fuelEfficiency": 5,
        "nvhLevels": 4.75,
        "safety": 7.95,
        "groundClearance": 8.5,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 8,
          "weighted": 240,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 5,
          "weighted": 50,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 35.87,
      "sheetCorePct": 55.18,
      "sheetMustHave30": 23.2,
      "sheetMustHavePct": 77.33,
      "sheetFeelGood20": 3.22,
      "sheetFeelGoodPct": 16.1,
      "sheetTotal70": 55.7,
      "sheetTotal65": 56.81,
      "sheetTrend70": -1.44,
      "sheetTrend65": 0.23,
      "sheetVfmPct": 103.48
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sonet-dct-htk-o",
    "carId": "sonet",
    "variantName": "DCT HTK O",
    "fullName": "Sonet DCT HTK O",
    "onRoadPriceLakhs": 11.41,
    "priceBracket": "11-12L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 172,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sonet DCT",
    "enginePerformanceScore": 6.9,
    "transmissionScore": 7.3,
    "cylinders": 3,
    "dctClutchType": "dry",
    "verifiedScores": {
      "coreProfileName": "Sonet DCT",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 6.9,
        "legroom": 6.32,
        "rearSeatWidth": 7,
        "headroom": 6.5,
        "bootspace": 7.3,
        "interiorQuality": 8.5,
        "rideComfort": 5.5,
        "handlingStability": 6.5,
        "fuelEfficiency": 5,
        "nvhLevels": 7.25,
        "safety": 4.32,
        "groundClearance": 8.5,
        "transmission": 7.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 3,
          "weighted": 45,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (3/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 2,
          "weighted": 16,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (2/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 5,
          "weighted": 40,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (5/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 43.5,
      "sheetCorePct": 66.92,
      "sheetMustHave30": 14.41,
      "sheetMustHavePct": 48.03,
      "sheetFeelGood20": 3.52,
      "sheetFeelGoodPct": 17.6,
      "sheetTotal70": 58.21,
      "sheetTotal65": 57.27,
      "sheetTrend70": -0.31,
      "sheetTrend65": -0.73,
      "sheetVfmPct": 100.38
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-nexon-mt-creative",
    "carId": "nexon",
    "variantName": "MT Creative",
    "fullName": "Nexon MT Creative",
    "onRoadPriceLakhs": 11.78,
    "priceBracket": "11-12L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 170,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Nexon MT",
    "enginePerformanceScore": 6.61,
    "transmissionScore": 0,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Nexon MT",
      "core": {
        "reliability": 5.5,
        "enginePerformance": 6.61,
        "legroom": 6.31,
        "rearSeatWidth": 7.7,
        "headroom": 5.5,
        "bootspace": 7.3,
        "interiorQuality": 6.75,
        "rideComfort": 7.75,
        "handlingStability": 7.25,
        "fuelEfficiency": 4.75,
        "nvhLevels": 5.5,
        "safety": 9.34,
        "groundClearance": 8.8,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 7.5,
          "weighted": 187.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (8/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 40.87,
      "sheetCorePct": 62.87,
      "sheetMustHave30": 19.775,
      "sheetMustHavePct": 65.92,
      "sheetFeelGood20": 1.72,
      "sheetFeelGoodPct": 8.6,
      "sheetTotal70": 58.06,
      "sheetTotal65": 58.21,
      "sheetTrend70": -1.6,
      "sheetTrend65": -0.97,
      "sheetVfmPct": 98.82
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-kylaq-tc-signature",
    "carId": "kylaq",
    "variantName": "TC Signature",
    "fullName": "Kylaq TC Signature",
    "onRoadPriceLakhs": 12.07,
    "priceBracket": "12-13L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 114,
    "torqueNm": 178,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Kylaq TC",
    "enginePerformanceScore": 7.4,
    "transmissionScore": 9.7,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Kylaq TC",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 7.4,
        "legroom": 7.23,
        "rearSeatWidth": 6.65,
        "headroom": 5.4,
        "bootspace": 6.6,
        "interiorQuality": 7.5,
        "rideComfort": 7.25,
        "handlingStability": 9,
        "fuelEfficiency": 4.25,
        "nvhLevels": 7,
        "safety": 9.96,
        "groundClearance": 6.9,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 135,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 7.75,
          "weighted": 116.25,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7.75/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.2,
      "sheetCorePct": 72.61,
      "sheetMustHave30": 15.6125,
      "sheetMustHavePct": 52.04,
      "sheetFeelGood20": 5.42,
      "sheetFeelGoodPct": 27.1,
      "sheetTotal70": 63.95,
      "sheetTotal65": 62.92,
      "sheetTrend70": 3.42,
      "sheetTrend65": 2.84,
      "sheetVfmPct": 104.26
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-magnite-turbo-cvt-tekna",
    "carId": "magnite",
    "variantName": "Turbo CVT Tekna",
    "fullName": "Magnite Turbo CVT Tekna",
    "onRoadPriceLakhs": 12.3,
    "priceBracket": "12-13L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 99,
    "torqueNm": 152,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Magnite Turbo CVT",
    "enginePerformanceScore": 5.76,
    "transmissionScore": 9.3,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Magnite Turbo CVT",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 5.76,
        "legroom": 6.49,
        "rearSeatWidth": 5.4,
        "headroom": 3.3,
        "bootspace": 5.8,
        "interiorQuality": 4.5,
        "rideComfort": 6.25,
        "handlingStability": 5.5,
        "fuelEfficiency": 4.75,
        "nvhLevels": 4.75,
        "safety": 7.95,
        "groundClearance": 8.5,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 8,
          "weighted": 240,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 5,
          "weighted": 50,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 38.57,
      "sheetCorePct": 59.34,
      "sheetMustHave30": 23.2,
      "sheetMustHavePct": 77.33,
      "sheetFeelGood20": 2.42,
      "sheetFeelGoodPct": 12.1,
      "sheetTotal70": 58.21,
      "sheetTotal65": 59.11,
      "sheetTrend70": -3,
      "sheetTrend65": -1.67,
      "sheetVfmPct": 96.12
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-brezza-na-tc-vxi",
    "carId": "brezza",
    "variantName": "NA TC VXI",
    "fullName": "Brezza NA TC VXI",
    "onRoadPriceLakhs": 12.38,
    "priceBracket": "12-13L",
    "powertrain": "NA Petrol",
    "powerBhp": 102,
    "torqueNm": 139,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Brezza NA TC",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Brezza NA TC",
      "core": {
        "reliability": 9.75,
        "enginePerformance": 5.86,
        "legroom": 6.49,
        "rearSeatWidth": 7,
        "headroom": 8.4,
        "bootspace": 5.6,
        "interiorQuality": 5.25,
        "rideComfort": 6.75,
        "handlingStability": 6.5,
        "fuelEfficiency": 5.5,
        "nvhLevels": 7.75,
        "safety": 8.71,
        "groundClearance": 8,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 25,
          "statusLabel": "<7\" screen"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (2/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 46.03,
      "sheetCorePct": 70.82,
      "sheetMustHave30": 8.1,
      "sheetMustHavePct": 27,
      "sheetFeelGood20": 1.7,
      "sheetFeelGoodPct": 8.5,
      "sheetTotal70": 55.82,
      "sheetTotal65": 53.63,
      "sheetTrend70": -5.62,
      "sheetTrend65": -7.39,
      "sheetVfmPct": 86.64
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-venue-turbo-dct-hx-5",
    "carId": "venue",
    "variantName": "Turbo DCT HX 5",
    "fullName": "Venue Turbo DCT HX 5",
    "onRoadPriceLakhs": 12.59,
    "priceBracket": "12-13L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 172,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Venue Turbo DCT",
    "enginePerformanceScore": 6.9,
    "transmissionScore": 7.3,
    "cylinders": 3,
    "dctClutchType": "dry",
    "verifiedScores": {
      "coreProfileName": "Venue Turbo DCT",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 6.9,
        "legroom": 6.61,
        "rearSeatWidth": 7.5,
        "headroom": 7.5,
        "bootspace": 7,
        "interiorQuality": 8.5,
        "rideComfort": 5.5,
        "handlingStability": 6.5,
        "fuelEfficiency": 5,
        "nvhLevels": 7.5,
        "safety": 9.47,
        "groundClearance": 7,
        "transmission": 7.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 7.75,
          "weighted": 193.75,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 3,
          "weighted": 45,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (3/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 2,
          "weighted": 16,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (2/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 44.85,
      "sheetCorePct": 69,
      "sheetMustHave30": 15.4475,
      "sheetMustHavePct": 51.49,
      "sheetFeelGood20": 3.42,
      "sheetFeelGoodPct": 17.1,
      "sheetTotal70": 60.31,
      "sheetTotal65": 59.43,
      "sheetTrend70": -1.73,
      "sheetTrend65": -2.21,
      "sheetVfmPct": 94.4
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-nexon-amt-creative-plus-s",
    "carId": "nexon",
    "variantName": "AMT Creative+S",
    "fullName": "Nexon AMT Creative+S",
    "onRoadPriceLakhs": 12.91,
    "priceBracket": "12-13L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 170,
    "transmission": "AMT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Nexon AMT",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 5,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Nexon AMT",
      "core": {
        "reliability": 5,
        "enginePerformance": 5.86,
        "legroom": 6.31,
        "rearSeatWidth": 7.7,
        "headroom": 5.5,
        "bootspace": 7.3,
        "interiorQuality": 6.75,
        "rideComfort": 7.75,
        "handlingStability": 7.25,
        "fuelEfficiency": 4.75,
        "nvhLevels": 5.5,
        "safety": 9.34,
        "groundClearance": 8.8,
        "transmission": 5
      },
      "mustHave": {
        "infotainment": {
          "raw": 7.5,
          "weighted": 187.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (8/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 41.55,
      "sheetCorePct": 63.93,
      "sheetMustHave30": 20.575,
      "sheetMustHavePct": 68.58,
      "sheetFeelGood20": 3.92,
      "sheetFeelGoodPct": 19.6,
      "sheetTotal70": 60.43,
      "sheetTotal65": 60.66,
      "sheetTrend70": -2.51,
      "sheetTrend65": -1.91,
      "sheetVfmPct": 93.98
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-kylaq-tc-signature-plus",
    "carId": "kylaq",
    "variantName": "TC Signature+",
    "fullName": "Kylaq TC Signature+",
    "onRoadPriceLakhs": 13.55,
    "priceBracket": "13-14L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 114,
    "torqueNm": 178,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Kylaq TC",
    "enginePerformanceScore": 7.4,
    "transmissionScore": 9.7,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Kylaq TC",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 7.4,
        "legroom": 7.23,
        "rearSeatWidth": 6.65,
        "headroom": 5.4,
        "bootspace": 6.6,
        "interiorQuality": 7.5,
        "rideComfort": 7.25,
        "handlingStability": 9,
        "fuelEfficiency": 4.25,
        "nvhLevels": 7,
        "safety": 9.96,
        "groundClearance": 6.9,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 7.5,
          "weighted": 187.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 7.75,
          "weighted": 116.25,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7.75/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.2,
      "sheetCorePct": 72.61,
      "sheetMustHave30": 23.4375,
      "sheetMustHavePct": 78.13,
      "sheetFeelGood20": 5.42,
      "sheetFeelGoodPct": 27.1,
      "sheetTotal70": 69.17,
      "sheetTotal65": 69.44,
      "sheetTrend70": 4.5,
      "sheetTrend65": 5.08,
      "sheetVfmPct": 102.5
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-brezza-na-tc-zxi",
    "carId": "brezza",
    "variantName": "NA TC ZXI",
    "fullName": "Brezza NA TC ZXI",
    "onRoadPriceLakhs": 13.86,
    "priceBracket": "13-14L",
    "powertrain": "NA Petrol",
    "powerBhp": 102,
    "torqueNm": 139,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Brezza NA TC",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Brezza NA TC",
      "core": {
        "reliability": 9.75,
        "enginePerformance": 5.86,
        "legroom": 6.49,
        "rearSeatWidth": 7,
        "headroom": 8.4,
        "bootspace": 5.6,
        "interiorQuality": 5.25,
        "rideComfort": 6.75,
        "handlingStability": 6.5,
        "fuelEfficiency": 5.5,
        "nvhLevels": 7.75,
        "safety": 8.71,
        "groundClearance": 8,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 25,
          "statusLabel": "<7\" screen"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 7,
          "weighted": 105,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 7,
          "weighted": 56,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (7/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 8,
          "weighted": 56,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (8/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 5,
          "weighted": 15,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (5/10)"
        }
      },
      "sheetCore65": 46.03,
      "sheetCorePct": 70.82,
      "sheetMustHave30": 15.15,
      "sheetMustHavePct": 50.5,
      "sheetFeelGood20": 3.91,
      "sheetFeelGoodPct": 19.55,
      "sheetTotal70": 61.63,
      "sheetTotal65": 60.61,
      "sheetTrend70": -3.86,
      "sheetTrend65": -4.59,
      "sheetVfmPct": 87.46
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-3xo-turbo-tc-revx-a",
    "carId": "3xo",
    "variantName": "Turbo TC RevX A",
    "fullName": "3XO Turbo TC RevX A",
    "onRoadPriceLakhs": 14.3,
    "priceBracket": "14-15L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 129,
    "torqueNm": 230,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "3XO Turbo TC",
    "enginePerformanceScore": 8.25,
    "transmissionScore": 9.7,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "3XO Turbo TC",
      "core": {
        "reliability": 6,
        "enginePerformance": 8.25,
        "legroom": 7.68,
        "rearSeatWidth": 8.55,
        "headroom": 6.7,
        "bootspace": 4.5,
        "interiorQuality": 7.5,
        "rideComfort": 7.75,
        "handlingStability": 8.25,
        "fuelEfficiency": 3.5,
        "nvhLevels": 7.25,
        "safety": 9.43,
        "groundClearance": 8.1,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 7.5,
          "weighted": 112.5,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7.5/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.58,
      "sheetCorePct": 73.2,
      "sheetMustHave30": 21.575,
      "sheetMustHavePct": 71.92,
      "sheetFeelGood20": 8.5,
      "sheetFeelGoodPct": 42.5,
      "sheetTotal70": 69.87,
      "sheetTotal65": 69.81,
      "sheetTrend70": 3.27,
      "sheetTrend65": 3.46,
      "sheetVfmPct": 97.64
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-nexon-dct-creative-plus-ps-camo",
    "carId": "nexon",
    "variantName": "DCT Creative+PS Camo",
    "fullName": "Nexon DCT Creative+PS Camo",
    "onRoadPriceLakhs": 14.9,
    "priceBracket": "14-15L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 170,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Nexon DCT",
    "enginePerformanceScore": 6.86,
    "transmissionScore": 8.3,
    "cylinders": 3,
    "dctClutchType": "wet",
    "verifiedScores": {
      "coreProfileName": "Nexon DCT",
      "core": {
        "reliability": 4.75,
        "enginePerformance": 6.86,
        "legroom": 6.31,
        "rearSeatWidth": 7.7,
        "headroom": 5.5,
        "bootspace": 7.3,
        "interiorQuality": 6.75,
        "rideComfort": 7.75,
        "handlingStability": 7.25,
        "fuelEfficiency": 4.5,
        "nvhLevels": 5.5,
        "safety": 9.34,
        "groundClearance": 8.8,
        "transmission": 8.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 8.5,
          "weighted": 212.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (8/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 7,
          "weighted": 56,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (7/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Built-in Dashcam"
        },
        "typeCWirelessCharger": {
          "raw": 8,
          "weighted": 56,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (8/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 10,
          "weighted": 30,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (10/10)"
        }
      },
      "sheetCore65": 43.22,
      "sheetCorePct": 66.49,
      "sheetMustHave30": 23.285,
      "sheetMustHavePct": 77.62,
      "sheetFeelGood20": 7.06,
      "sheetFeelGoodPct": 35.3,
      "sheetTotal70": 65.6,
      "sheetTotal65": 66.16,
      "sheetTrend70": -2.48,
      "sheetTrend65": -1.71,
      "sheetVfmPct": 88.8
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-venue-turbo-dct-hx-8",
    "carId": "venue",
    "variantName": "Turbo DCT HX 8",
    "fullName": "Venue Turbo DCT HX 8",
    "onRoadPriceLakhs": 14.95,
    "priceBracket": "14-15L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 172,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Venue Turbo DCT",
    "enginePerformanceScore": 6.9,
    "transmissionScore": 7.3,
    "cylinders": 3,
    "dctClutchType": "dry",
    "verifiedScores": {
      "coreProfileName": "Venue Turbo DCT",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 6.9,
        "legroom": 6.61,
        "rearSeatWidth": 7.5,
        "headroom": 7.5,
        "bootspace": 7,
        "interiorQuality": 8.5,
        "rideComfort": 5.5,
        "handlingStability": 6.5,
        "fuelEfficiency": 5,
        "nvhLevels": 7.5,
        "safety": 9.47,
        "groundClearance": 7,
        "transmission": 7.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (8/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 9,
          "weighted": 27,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (9/10)"
        }
      },
      "sheetCore65": 44.85,
      "sheetCorePct": 69,
      "sheetMustHave30": 25,
      "sheetMustHavePct": 83.33,
      "sheetFeelGood20": 9.71,
      "sheetFeelGoodPct": 48.55,
      "sheetTotal70": 69.82,
      "sheetTotal65": 70.54,
      "sheetTrend70": 1.62,
      "sheetTrend65": 2.54,
      "sheetVfmPct": 94.36
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-3xo-turbo-tc-ax5l",
    "carId": "3xo",
    "variantName": "Turbo TC AX5L",
    "fullName": "3XO Turbo TC AX5L",
    "onRoadPriceLakhs": 15.3,
    "priceBracket": "15-16L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 129,
    "torqueNm": 230,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "3XO Turbo TC",
    "enginePerformanceScore": 8.25,
    "transmissionScore": 9.7,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "3XO Turbo TC",
      "core": {
        "reliability": 6,
        "enginePerformance": 8.25,
        "legroom": 7.68,
        "rearSeatWidth": 8.55,
        "headroom": 6.7,
        "bootspace": 4.5,
        "interiorQuality": 7.5,
        "rideComfort": 7.75,
        "handlingStability": 8.25,
        "fuelEfficiency": 3.5,
        "nvhLevels": 7.25,
        "safety": 9.43,
        "groundClearance": 8.1,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 7.5,
          "weighted": 112.5,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (7.5/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 7,
          "weighted": 140,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (7/10)"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.58,
      "sheetCorePct": 73.2,
      "sheetMustHave30": 26.375,
      "sheetMustHavePct": 87.92,
      "sheetFeelGood20": 7.4,
      "sheetFeelGoodPct": 37,
      "sheetTotal70": 72.52,
      "sheetTotal65": 73.26,
      "sheetTrend70": 3.49,
      "sheetTrend65": 4.41,
      "sheetVfmPct": 95.76
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-venue-turbo-dct-hx10",
    "carId": "venue",
    "variantName": "Turbo DCT HX10",
    "fullName": "Venue Turbo DCT HX10",
    "onRoadPriceLakhs": 16.82,
    "priceBracket": "16-17L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 118,
    "torqueNm": 172,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Venue Turbo DCT",
    "enginePerformanceScore": 6.9,
    "transmissionScore": 7.3,
    "cylinders": 3,
    "dctClutchType": "dry",
    "verifiedScores": {
      "coreProfileName": "Venue Turbo DCT",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 6.9,
        "legroom": 6.61,
        "rearSeatWidth": 7.5,
        "headroom": 7.5,
        "bootspace": 7,
        "interiorQuality": 8.5,
        "rideComfort": 5.5,
        "handlingStability": 6.5,
        "fuelEfficiency": 5,
        "nvhLevels": 7.5,
        "safety": 9.47,
        "groundClearance": 7,
        "transmission": 7.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Built-in Dashcam"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 10,
          "weighted": 200,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (10/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (8/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 9,
          "weighted": 27,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (9/10)"
        }
      },
      "sheetCore65": 44.85,
      "sheetCorePct": 69,
      "sheetMustHave30": 27,
      "sheetMustHavePct": 90,
      "sheetFeelGood20": 13.21,
      "sheetFeelGoodPct": 66.05,
      "sheetTotal70": 72.9,
      "sheetTotal65": 73.95,
      "sheetTrend70": 0.48,
      "sheetTrend65": 1.59,
      "sheetVfmPct": 87.94
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-kushaq-mt-classic-plus",
    "carId": "kushaq",
    "variantName": "MT Classic Plus",
    "fullName": "Kushaq MT Classic Plus",
    "onRoadPriceLakhs": 12.41,
    "priceBracket": "12-13L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 114,
    "torqueNm": 178,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Kushaq MT",
    "enginePerformanceScore": 7.65,
    "transmissionScore": 0,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Kushaq MT",
      "core": {
        "reliability": 7,
        "enginePerformance": 7.65,
        "legroom": 8.6,
        "rearSeatWidth": 5.5,
        "headroom": 5.1,
        "bootspace": 7.3,
        "interiorQuality": 9,
        "rideComfort": 8,
        "handlingStability": 9.75,
        "fuelEfficiency": 5,
        "nvhLevels": 8.5,
        "safety": 9.96,
        "groundClearance": 6.8,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.63,
      "sheetCorePct": 73.28,
      "sheetMustHave30": 13.14,
      "sheetMustHavePct": 43.8,
      "sheetFeelGood20": 5.22,
      "sheetFeelGoodPct": 26.1,
      "sheetTotal70": 62.67,
      "sheetTotal65": 61.19,
      "sheetTrend70": 1.14,
      "sheetTrend65": 0.08,
      "sheetVfmPct": 101
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-na-mt-hte",
    "carId": "seltos",
    "variantName": "NA MT HTE",
    "fullName": "Seltos NA MT HTE",
    "onRoadPriceLakhs": 13.11,
    "priceBracket": "13-14L",
    "powertrain": "NA Petrol",
    "powerBhp": 113,
    "torqueNm": 144,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos NA MT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 0,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Seltos NA MT",
      "core": {
        "reliability": 9,
        "enginePerformance": 6.01,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5.25,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (2/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 50.03,
      "sheetCorePct": 76.96,
      "sheetMustHave30": 14.99,
      "sheetMustHavePct": 49.97,
      "sheetFeelGood20": 1.22,
      "sheetFeelGoodPct": 6.1,
      "sheetTotal70": 64.48,
      "sheetTotal65": 63.13,
      "sheetTrend70": 0.99,
      "sheetTrend65": -0.01,
      "sheetVfmPct": 96.3
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-na-mt-smart-plus",
    "carId": "sierra",
    "variantName": "NA MT Smart+",
    "fullName": "Sierra NA MT Smart+",
    "onRoadPriceLakhs": 13.5,
    "priceBracket": "13-14L",
    "powertrain": "NA Petrol",
    "powerBhp": 105,
    "torqueNm": 145,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra NA MT",
    "enginePerformanceScore": 5.65,
    "transmissionScore": 0,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Sierra NA MT",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 5.65,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5.25,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 5,
          "weighted": 75,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (5/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.14,
      "sheetCorePct": 72.52,
      "sheetMustHave30": 14.05,
      "sheetMustHavePct": 46.83,
      "sheetFeelGood20": 2.52,
      "sheetFeelGoodPct": 12.6,
      "sheetTotal70": 61.39,
      "sheetTotal65": 60.11,
      "sheetTrend70": -3.15,
      "sheetTrend65": -4.11,
      "sheetVfmPct": 89.06
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-duster-mt-evolution",
    "carId": "duster",
    "variantName": "MT Evolution",
    "fullName": "Duster MT Evolution",
    "onRoadPriceLakhs": 13.64,
    "priceBracket": "13-14L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 99,
    "torqueNm": 166,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Duster MT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 0,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Duster MT",
      "core": {
        "reliability": 7,
        "enginePerformance": 6.01,
        "legroom": 7.74,
        "rearSeatWidth": 8.25,
        "headroom": 9.1,
        "bootspace": 11.5,
        "interiorQuality": 7.5,
        "rideComfort": 9.5,
        "handlingStability": 9.5,
        "fuelEfficiency": 5,
        "nvhLevels": 7.75,
        "safety": 9.64,
        "groundClearance": 9.2,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.5,
          "weighted": 237.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 5,
          "weighted": 40,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (5/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (10/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.94,
      "sheetCorePct": 73.75,
      "sheetMustHave30": 18.675,
      "sheetMustHavePct": 62.25,
      "sheetFeelGood20": 2.42,
      "sheetFeelGoodPct": 12.1,
      "sheetTotal70": 65.28,
      "sheetTotal65": 64.71,
      "sheetTrend70": 0.37,
      "sheetTrend65": 0.11,
      "sheetVfmPct": 94.88
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-kushaq-tc-classic-plus",
    "carId": "kushaq",
    "variantName": "TC Classic Plus",
    "fullName": "Kushaq TC Classic Plus",
    "onRoadPriceLakhs": 14.96,
    "priceBracket": "14-15L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 114,
    "torqueNm": 178,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Kushaq TC",
    "enginePerformanceScore": 7.9,
    "transmissionScore": 9.7,
    "cylinders": 3,
    "verifiedScores": {
      "coreProfileName": "Kushaq TC",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 7.9,
        "legroom": 8.6,
        "rearSeatWidth": 5.5,
        "headroom": 5.1,
        "bootspace": 7.3,
        "interiorQuality": 9,
        "rideComfort": 8,
        "handlingStability": 9.75,
        "fuelEfficiency": 4.25,
        "nvhLevels": 8.5,
        "safety": 9.96,
        "groundClearance": 6.8,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 8,
          "weighted": 40,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 50.6,
      "sheetCorePct": 77.85,
      "sheetMustHave30": 16.08,
      "sheetMustHavePct": 53.6,
      "sheetFeelGood20": 5.62,
      "sheetFeelGoodPct": 28.1,
      "sheetTotal70": 68.03,
      "sheetTotal65": 66.81,
      "sheetTrend70": -0.19,
      "sheetTrend65": -1.21,
      "sheetVfmPct": 90.94
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-na-mt-pure",
    "carId": "sierra",
    "variantName": "NA MT Pure",
    "fullName": "Sierra NA MT Pure",
    "onRoadPriceLakhs": 15.4,
    "priceBracket": "15-16L",
    "powertrain": "NA Petrol",
    "powerBhp": 105,
    "torqueNm": 145,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra NA MT",
    "enginePerformanceScore": 5.65,
    "transmissionScore": 0,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Sierra NA MT",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 5.65,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5.25,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 7.25,
          "weighted": 181.25,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 5,
          "weighted": 75,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (5/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.14,
      "sheetCorePct": 72.52,
      "sheetMustHave30": 20.8625,
      "sheetMustHavePct": 69.54,
      "sheetFeelGood20": 2.92,
      "sheetFeelGoodPct": 14.6,
      "sheetTotal70": 66.13,
      "sheetTotal65": 65.99,
      "sheetTrend70": -3.13,
      "sheetTrend65": -3.1,
      "sheetVfmPct": 85.7
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-victoris-na-tc-vxi",
    "carId": "victoris",
    "variantName": "NA TC VXI",
    "fullName": "Victoris NA TC VXI",
    "onRoadPriceLakhs": 15.52,
    "priceBracket": "15-16L",
    "powertrain": "NA Petrol",
    "powerBhp": 102,
    "torqueNm": 139,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Victoris NA TC",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Victoris NA TC",
      "core": {
        "reliability": 9.75,
        "enginePerformance": 5.86,
        "legroom": 7.98,
        "rearSeatWidth": 7.25,
        "headroom": 7.1,
        "bootspace": 9,
        "interiorQuality": 7,
        "rideComfort": 8.25,
        "handlingStability": 6.25,
        "fuelEfficiency": 5.5,
        "nvhLevels": 7,
        "safety": 8.95,
        "groundClearance": 9,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 3,
          "weighted": 24,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (3/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 49.12,
      "sheetCorePct": 75.57,
      "sheetMustHave30": 19.24,
      "sheetMustHavePct": 64.13,
      "sheetFeelGood20": 2.12,
      "sheetFeelGoodPct": 10.6,
      "sheetTotal70": 66.78,
      "sheetTotal65": 66.21,
      "sheetTrend70": -2.76,
      "sheetTrend65": -3.17,
      "sheetVfmPct": 85.32
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-grand-vitara-tc-delta",
    "carId": "grand-vitara",
    "variantName": "TC Delta",
    "fullName": "Grand Vitara TC Delta",
    "onRoadPriceLakhs": 15.69,
    "priceBracket": "15-16L",
    "powertrain": "NA Petrol",
    "powerBhp": 102,
    "torqueNm": 139,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Grand Vitara TC",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Grand Vitara TC",
      "core": {
        "reliability": 9.75,
        "enginePerformance": 5.86,
        "legroom": 7.98,
        "rearSeatWidth": 7.25,
        "headroom": 6.6,
        "bootspace": 7,
        "interiorQuality": 5.5,
        "rideComfort": 8.25,
        "handlingStability": 6.25,
        "fuelEfficiency": 5.5,
        "nvhLevels": 6.25,
        "safety": 8.71,
        "groundClearance": 8.8,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 5,
          "weighted": 80,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 12,
          "statusLabel": "Electric Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 5,
          "weighted": 40,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (5/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 47.17,
      "sheetCorePct": 72.57,
      "sheetMustHave30": 19.6,
      "sheetMustHavePct": 65.33,
      "sheetFeelGood20": 3.42,
      "sheetFeelGoodPct": 17.1,
      "sheetTotal70": 65.57,
      "sheetTotal65": 65.21,
      "sheetTrend70": -4.36,
      "sheetTrend65": -4.57,
      "sheetVfmPct": 83.12
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-na-mt-htk",
    "carId": "seltos",
    "variantName": "NA MT HTK",
    "fullName": "Seltos NA MT HTK",
    "onRoadPriceLakhs": 15.72,
    "priceBracket": "15-16L",
    "powertrain": "NA Petrol",
    "powerBhp": 113,
    "torqueNm": 144,
    "transmission": "MT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos NA MT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 0,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Seltos NA MT",
      "core": {
        "reliability": 9,
        "enginePerformance": 6.01,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5.25,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 0
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (2/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 50.03,
      "sheetCorePct": 76.96,
      "sheetMustHave30": 22.25,
      "sheetMustHavePct": 74.17,
      "sheetFeelGood20": 3.72,
      "sheetFeelGoodPct": 18.6,
      "sheetTotal70": 70.57,
      "sheetTotal65": 70.43,
      "sheetTrend70": 0.57,
      "sheetTrend65": 0.58,
      "sheetVfmPct": 89.6
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-na-cvt-hte-o",
    "carId": "seltos",
    "variantName": "NA CVT HTE O",
    "fullName": "Seltos NA CVT HTE O",
    "onRoadPriceLakhs": 16.03,
    "priceBracket": "16-17L",
    "powertrain": "NA Petrol",
    "powerBhp": 113,
    "torqueNm": 144,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos NA CVT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 9.3,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Seltos NA CVT",
      "core": {
        "reliability": 8.5,
        "enginePerformance": 6.01,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (2/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 52.73,
      "sheetCorePct": 81.12,
      "sheetMustHave30": 17.95,
      "sheetMustHavePct": 59.83,
      "sheetFeelGood20": 4.32,
      "sheetFeelGoodPct": 21.6,
      "sheetTotal70": 70.91,
      "sheetTotal65": 69.85,
      "sheetTrend70": 0.21,
      "sheetTrend65": -0.73,
      "sheetVfmPct": 87.14
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-elevate-cvt-v",
    "carId": "elevate",
    "variantName": "CVT V",
    "fullName": "Elevate CVT V",
    "onRoadPriceLakhs": 16.03,
    "priceBracket": "16-17L",
    "powertrain": "NA Petrol",
    "powerBhp": 119,
    "torqueNm": 145,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Elevate CVT",
    "enginePerformanceScore": 6.69,
    "transmissionScore": 9.3,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Elevate CVT",
      "core": {
        "reliability": 9.25,
        "enginePerformance": 6.69,
        "legroom": 8.38,
        "rearSeatWidth": 7,
        "headroom": 6.8,
        "bootspace": 9.6,
        "interiorQuality": 8.75,
        "rideComfort": 8.5,
        "handlingStability": 8,
        "fuelEfficiency": 5,
        "nvhLevels": 6,
        "safety": 8.85,
        "groundClearance": 10,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 4,
          "weighted": 60,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (4/10)"
        },
        "cruiseControl": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 51.45,
      "sheetCorePct": 79.15,
      "sheetMustHave30": 17.4,
      "sheetMustHavePct": 58,
      "sheetFeelGood20": 1.22,
      "sheetFeelGoodPct": 6.1,
      "sheetTotal70": 67.62,
      "sheetTotal65": 66.56,
      "sheetTrend70": -3.08,
      "sheetTrend65": -4.02,
      "sheetVfmPct": 83.04
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-na-cvt-htk",
    "carId": "seltos",
    "variantName": "NA CVT HTK",
    "fullName": "Seltos NA CVT HTK",
    "onRoadPriceLakhs": 17.18,
    "priceBracket": "17-18L",
    "powertrain": "NA Petrol",
    "powerBhp": 113,
    "torqueNm": 144,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos NA CVT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 9.3,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Seltos NA CVT",
      "core": {
        "reliability": 8.5,
        "enginePerformance": 6.01,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 9,
          "weighted": 135,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (9/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (2/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 52.73,
      "sheetCorePct": 81.12,
      "sheetMustHave30": 24.6,
      "sheetMustHavePct": 82,
      "sheetFeelGood20": 4.92,
      "sheetFeelGoodPct": 24.6,
      "sheetTotal70": 75.65,
      "sheetTotal65": 75.69,
      "sheetTrend70": 2.47,
      "sheetTrend65": 2.55,
      "sheetVfmPct": 88.12
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-victoris-na-tc-zxi-o",
    "carId": "victoris",
    "variantName": "NA TC ZXI O",
    "fullName": "Victoris NA TC ZXI O",
    "onRoadPriceLakhs": 17.62,
    "priceBracket": "17-18L",
    "powertrain": "NA Petrol",
    "powerBhp": 102,
    "torqueNm": 139,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Victoris NA TC",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Victoris NA TC",
      "core": {
        "reliability": 9.75,
        "enginePerformance": 5.86,
        "legroom": 7.98,
        "rearSeatWidth": 7.25,
        "headroom": 7.1,
        "bootspace": 9,
        "interiorQuality": 7,
        "rideComfort": 8.25,
        "handlingStability": 6.25,
        "fuelEfficiency": 5.5,
        "nvhLevels": 7,
        "safety": 8.95,
        "groundClearance": 9,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Powered Tailgate (10/10)"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 49.12,
      "sheetCorePct": 75.57,
      "sheetMustHave30": 22.84,
      "sheetMustHavePct": 76.13,
      "sheetFeelGood20": 6.9,
      "sheetFeelGoodPct": 34.5,
      "sheetTotal70": 71.57,
      "sheetTotal65": 71.6,
      "sheetTrend70": -2.51,
      "sheetTrend65": -2.48,
      "sheetVfmPct": 81.28
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-duster-turbo-dct-adventure",
    "carId": "duster",
    "variantName": "Turbo DCT Adventure",
    "fullName": "Duster Turbo DCT Adventure",
    "onRoadPriceLakhs": 17.9,
    "priceBracket": "17-18L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 160,
    "torqueNm": 280,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Duster Turbo DCT",
    "enginePerformanceScore": 10.02,
    "transmissionScore": 8.3,
    "cylinders": 4,
    "dctClutchType": "wet",
    "verifiedScores": {
      "coreProfileName": "Duster Turbo DCT",
      "core": {
        "reliability": 6.75,
        "enginePerformance": 10.02,
        "legroom": 7.74,
        "rearSeatWidth": 8.25,
        "headroom": 9.1,
        "bootspace": 11.5,
        "interiorQuality": 7.5,
        "rideComfort": 9.5,
        "handlingStability": 9.5,
        "fuelEfficiency": 4.25,
        "nvhLevels": 7.75,
        "safety": 9.64,
        "groundClearance": 9.2,
        "transmission": 8.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.5,
          "weighted": 237.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 8,
          "weighted": 56,
          "maxWeight": 7,
          "statusLabel": "Powered Tailgate (8/10)"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (10/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 53.64,
      "sheetCorePct": 82.52,
      "sheetMustHave30": 26.375,
      "sheetMustHavePct": 87.92,
      "sheetFeelGood20": 7.96,
      "sheetFeelGoodPct": 39.8,
      "sheetTotal70": 79.33,
      "sheetTotal65": 79.6,
      "sheetTrend70": 4.68,
      "sheetTrend65": 4.94,
      "sheetVfmPct": 88.94
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-thar-roxx-tc-mx3",
    "carId": "thar-roxx",
    "variantName": "TC MX3",
    "fullName": "Thar Roxx TC MX3",
    "onRoadPriceLakhs": 18.1,
    "priceBracket": "18-19L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 174,
    "torqueNm": 380,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Thar Roxx TC",
    "enginePerformanceScore": 12.21,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Thar Roxx TC",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 12.21,
        "legroom": 11.07,
        "rearSeatWidth": 11,
        "headroom": 11,
        "bootspace": 9.3,
        "interiorQuality": 7.5,
        "rideComfort": 8.5,
        "handlingStability": 5,
        "fuelEfficiency": 3,
        "nvhLevels": 6.5,
        "safety": 9.75,
        "groundClearance": 10.6,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 25,
          "statusLabel": "8\"+ / 4\"+ IC"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 30,
          "statusLabel": "Reverse Only"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 15,
          "statusLabel": "Absent"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (8/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 53.06,
      "sheetCorePct": 81.64,
      "sheetMustHave30": 17.04,
      "sheetMustHavePct": 56.8,
      "sheetFeelGood20": 4.6,
      "sheetFeelGoodPct": 23,
      "sheetTotal70": 70.81,
      "sheetTotal65": 69.56,
      "sheetTrend70": -4.24,
      "sheetTrend65": -5.51,
      "sheetVfmPct": 76.86
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-na-cvt-htk-o",
    "carId": "seltos",
    "variantName": "NA CVT HTK O",
    "fullName": "Seltos NA CVT HTK O",
    "onRoadPriceLakhs": 18.45,
    "priceBracket": "18-19L",
    "powertrain": "NA Petrol",
    "powerBhp": 113,
    "torqueNm": 144,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos NA CVT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 9.3,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Seltos NA CVT",
      "core": {
        "reliability": 8.5,
        "enginePerformance": 6.01,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (2/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 52.73,
      "sheetCorePct": 81.12,
      "sheetMustHave30": 24.75,
      "sheetMustHavePct": 82.5,
      "sheetFeelGood20": 10.92,
      "sheetFeelGoodPct": 54.6,
      "sheetTotal70": 78.75,
      "sheetTotal65": 78.82,
      "sheetTrend70": 3.02,
      "sheetTrend65": 3.04,
      "sheetVfmPct": 85.44
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-na-dct-pure-plus",
    "carId": "sierra",
    "variantName": "NA DCT Pure+",
    "fullName": "Sierra NA DCT Pure+",
    "onRoadPriceLakhs": 18.59,
    "priceBracket": "18-19L",
    "powertrain": "NA Petrol",
    "powerBhp": 105,
    "torqueNm": 145,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra NA DCT",
    "enginePerformanceScore": 5.9,
    "transmissionScore": 8.3,
    "cylinders": 4,
    "dctClutchType": "wet",
    "verifiedScores": {
      "coreProfileName": "Sierra NA DCT",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 5.9,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 8.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 8.5,
          "weighted": 212.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 5,
          "weighted": 25,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (5/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 49.49,
      "sheetCorePct": 76.14,
      "sheetMustHave30": 25.025,
      "sheetMustHavePct": 83.42,
      "sheetFeelGood20": 7.67,
      "sheetFeelGoodPct": 38.35,
      "sheetTotal70": 73.82,
      "sheetTotal65": 74.18,
      "sheetTrend70": -2.18,
      "sheetTrend65": -1.88,
      "sheetVfmPct": 79.8
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-na-dct-pure-plus-l",
    "carId": "sierra",
    "variantName": "NA DCT Pure+ L",
    "fullName": "Sierra NA DCT Pure+ L",
    "onRoadPriceLakhs": 19.04,
    "priceBracket": "19-20L",
    "powertrain": "NA Petrol",
    "powerBhp": 105,
    "torqueNm": 145,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra NA DCT",
    "enginePerformanceScore": 5.9,
    "transmissionScore": 8.3,
    "cylinders": 4,
    "dctClutchType": "wet",
    "verifiedScores": {
      "coreProfileName": "Sierra NA DCT",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 5.9,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 8.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 8.5,
          "weighted": 212.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 5,
          "weighted": 25,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (5/10)"
        },
        "ventilatedSeats": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (10/10)"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (10/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Extended Thigh Support"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 49.49,
      "sheetCorePct": 76.14,
      "sheetMustHave30": 25.025,
      "sheetMustHavePct": 83.42,
      "sheetFeelGood20": 12.47,
      "sheetFeelGoodPct": 62.35,
      "sheetTotal70": 76.22,
      "sheetTotal65": 76.58,
      "sheetTrend70": -0.64,
      "sheetTrend65": -0.36,
      "sheetVfmPct": 80.44
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-turbo-dct-htk-o",
    "carId": "seltos",
    "variantName": "Turbo DCT HTK O",
    "fullName": "Seltos Turbo DCT HTK O",
    "onRoadPriceLakhs": 19.37,
    "priceBracket": "19-20L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 158,
    "torqueNm": 253,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos Turbo DCT",
    "enginePerformanceScore": 9.48,
    "transmissionScore": 7.3,
    "cylinders": 4,
    "dctClutchType": "dry",
    "verifiedScores": {
      "coreProfileName": "Seltos Turbo DCT",
      "core": {
        "reliability": 7.25,
        "enginePerformance": 9.48,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.75,
        "fuelEfficiency": 4.5,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 7.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 2,
          "weighted": 30,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (2/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 54.72,
      "sheetCorePct": 84.18,
      "sheetMustHave30": 24.35,
      "sheetMustHavePct": 81.17,
      "sheetFeelGood20": 10.92,
      "sheetFeelGoodPct": 54.6,
      "sheetTotal70": 80.62,
      "sheetTotal65": 80.47,
      "sheetTrend70": 3.15,
      "sheetTrend65": 2.89,
      "sheetVfmPct": 83.08
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-elevate-cvt-zx",
    "carId": "elevate",
    "variantName": "CVT ZX",
    "fullName": "Elevate CVT ZX",
    "onRoadPriceLakhs": 19.62,
    "priceBracket": "19-20L",
    "powertrain": "NA Petrol",
    "powerBhp": 119,
    "torqueNm": 145,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Elevate CVT",
    "enginePerformanceScore": 6.69,
    "transmissionScore": 9.3,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Elevate CVT",
      "core": {
        "reliability": 9.25,
        "enginePerformance": 6.69,
        "legroom": 8.38,
        "rearSeatWidth": 7,
        "headroom": 6.8,
        "bootspace": 9.6,
        "interiorQuality": 8.75,
        "rideComfort": 8.5,
        "handlingStability": 8,
        "fuelEfficiency": 5,
        "nvhLevels": 6,
        "safety": 8.85,
        "groundClearance": 10,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 9,
          "weighted": 135,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (9/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Standard Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 8,
          "weighted": 160,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (8/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 8,
          "weighted": 24,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (8/10)"
        }
      },
      "sheetCore65": 51.45,
      "sheetCorePct": 79.15,
      "sheetMustHave30": 25.2,
      "sheetMustHavePct": 84,
      "sheetFeelGood20": 9.04,
      "sheetFeelGoodPct": 45.2,
      "sheetTotal70": 76.73,
      "sheetTotal65": 76.97,
      "sheetTrend70": -1.2,
      "sheetTrend65": -1.08,
      "sheetVfmPct": 78.46
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-na-dct-adventure",
    "carId": "sierra",
    "variantName": "NA DCT Adventure",
    "fullName": "Sierra NA DCT Adventure",
    "onRoadPriceLakhs": 19.66,
    "priceBracket": "19-20L",
    "powertrain": "NA Petrol",
    "powerBhp": 105,
    "torqueNm": 145,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra NA DCT",
    "enginePerformanceScore": 5.9,
    "transmissionScore": 8.3,
    "cylinders": 4,
    "dctClutchType": "wet",
    "verifiedScores": {
      "coreProfileName": "Sierra NA DCT",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 5.9,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 8.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 8,
          "weighted": 40,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (8/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 49.49,
      "sheetCorePct": 76.14,
      "sheetMustHave30": 27.29,
      "sheetMustHavePct": 90.97,
      "sheetFeelGood20": 8.32,
      "sheetFeelGoodPct": 41.6,
      "sheetTotal70": 75.66,
      "sheetTotal65": 76.4,
      "sheetTrend70": -2.35,
      "sheetTrend65": -1.73,
      "sheetVfmPct": 77.72
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-duster-hybrid-evolution",
    "carId": "duster",
    "variantName": "Hybrid Evolution",
    "fullName": "Duster Hybrid Evolution",
    "onRoadPriceLakhs": 19.94,
    "priceBracket": "19-20L",
    "powertrain": "Strong Hybrid",
    "powerBhp": 160,
    "torqueNm": 208,
    "transmission": "e-CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Duster Hybrid",
    "enginePerformanceScore": 8.97,
    "transmissionScore": 10,
    "verifiedScores": {
      "coreProfileName": "Duster Hybrid",
      "core": {
        "reliability": 7.25,
        "enginePerformance": 8.97,
        "legroom": 7.74,
        "rearSeatWidth": 8.25,
        "headroom": 9.1,
        "bootspace": 11.5,
        "interiorQuality": 7.5,
        "rideComfort": 9.5,
        "handlingStability": 9.5,
        "fuelEfficiency": 7.75,
        "nvhLevels": 8,
        "safety": 9.64,
        "groundClearance": 9.2,
        "transmission": 10
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.5,
          "weighted": 237.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 18,
          "statusLabel": "Absent"
        },
        "camera360": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 30,
          "statusLabel": "Reverse + Guidance"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 9,
          "weighted": 135,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (9/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 30,
          "statusLabel": "Absent"
        },
        "paddleShifter": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (10/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 55.79,
      "sheetCorePct": 85.84,
      "sheetMustHave30": 22.725,
      "sheetMustHavePct": 75.75,
      "sheetFeelGood20": 1.62,
      "sheetFeelGoodPct": 8.1,
      "sheetTotal70": 76.05,
      "sheetTotal65": 75.54,
      "sheetTrend70": -2.46,
      "sheetTrend65": -3.11,
      "sheetVfmPct": 75.76
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-victoris-na-tc-zxi-plus-o",
    "carId": "victoris",
    "variantName": "NA TC ZXI+O",
    "fullName": "Victoris NA TC ZXI+O",
    "onRoadPriceLakhs": 20.24,
    "priceBracket": "20-21L",
    "powertrain": "NA Petrol",
    "powerBhp": 102,
    "torqueNm": 139,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Victoris NA TC",
    "enginePerformanceScore": 5.86,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Victoris NA TC",
      "core": {
        "reliability": 9.75,
        "enginePerformance": 5.86,
        "legroom": 7.98,
        "rearSeatWidth": 7.25,
        "headroom": 7.1,
        "bootspace": 9,
        "interiorQuality": 7,
        "rideComfort": 8.25,
        "handlingStability": 6.25,
        "fuelEfficiency": 5.5,
        "nvhLevels": 7,
        "safety": 8.95,
        "groundClearance": 9,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9,
          "weighted": 225,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (9/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (10/10)"
        },
        "adas": {
          "raw": 9,
          "weighted": 180,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (9/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (10/10)"
        },
        "electricTailgate": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Powered Tailgate (10/10)"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 10,
          "weighted": 30,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (10/10)"
        }
      },
      "sheetCore65": 49.12,
      "sheetCorePct": 75.57,
      "sheetMustHave30": 28.31,
      "sheetMustHavePct": 94.37,
      "sheetFeelGood20": 13.7,
      "sheetFeelGoodPct": 68.5,
      "sheetTotal70": 78.62,
      "sheetTotal65": 79.56,
      "sheetTrend70": -0.43,
      "sheetTrend65": 0.35,
      "sheetVfmPct": 78.62
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-harrier-turbo-tc-pure-x",
    "carId": "harrier",
    "variantName": "Turbo TC Pure X",
    "fullName": "Harrier Turbo TC Pure X",
    "onRoadPriceLakhs": 20.77,
    "priceBracket": "20-21L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 168,
    "torqueNm": 280,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Harrier Turbo TC",
    "enginePerformanceScore": 10.24,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Harrier Turbo TC",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 10.24,
        "legroom": 10.13,
        "rearSeatWidth": 13.6,
        "headroom": 9.9,
        "bootspace": 9.2,
        "interiorQuality": 8.75,
        "rideComfort": 9,
        "handlingStability": 8.75,
        "fuelEfficiency": 3,
        "nvhLevels": 8.75,
        "safety": 9.53,
        "groundClearance": 8.5,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.25,
          "weighted": 231.25,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 12,
          "statusLabel": "Absent"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "tpms": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 54.94,
      "sheetCorePct": 84.53,
      "sheetMustHave30": 22.3125,
      "sheetMustHavePct": 74.38,
      "sheetFeelGood20": 4.62,
      "sheetFeelGoodPct": 23.1,
      "sheetTotal70": 76.36,
      "sheetTotal65": 75.85,
      "sheetTrend70": -3.62,
      "sheetTrend65": -4.31,
      "sheetVfmPct": 73.04
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-turbo-tc-adventure-plus",
    "carId": "sierra",
    "variantName": "Turbo TC Adventure+",
    "fullName": "Sierra Turbo TC Adventure+",
    "onRoadPriceLakhs": 21.05,
    "priceBracket": "21-22L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 158,
    "torqueNm": 255,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra Turbo TC",
    "enginePerformanceScore": 9.51,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Sierra Turbo TC",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 9.51,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 3.5,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.25,
          "weighted": 231.25,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 8,
          "weighted": 40,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (8/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Extended Thigh Support"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 10,
          "weighted": 30,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (10/10)"
        }
      },
      "sheetCore65": 52.21,
      "sheetCorePct": 80.32,
      "sheetMustHave30": 28.9525,
      "sheetMustHavePct": 96.51,
      "sheetFeelGood20": 10.82,
      "sheetFeelGoodPct": 54.1,
      "sheetTotal70": 80.94,
      "sheetTotal65": 81.75,
      "sheetTrend70": 0.49,
      "sheetTrend65": 1.09,
      "sheetVfmPct": 77.68
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-na-cvt-htx-a",
    "carId": "seltos",
    "variantName": "NA CVT HTX A",
    "fullName": "Seltos NA CVT HTX A",
    "onRoadPriceLakhs": 21.33,
    "priceBracket": "21-22L",
    "powertrain": "NA Petrol",
    "powerBhp": 113,
    "torqueNm": 144,
    "transmission": "CVT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos NA CVT",
    "enginePerformanceScore": 6.01,
    "transmissionScore": 9.3,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Seltos NA CVT",
      "core": {
        "reliability": 8.5,
        "enginePerformance": 6.01,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 5,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 9.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 10,
          "weighted": 200,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (10/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 10,
          "weighted": 30,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (10/10)"
        }
      },
      "sheetCore65": 52.73,
      "sheetCorePct": 81.12,
      "sheetMustHave30": 29.3,
      "sheetMustHavePct": 97.67,
      "sheetFeelGood20": 14.62,
      "sheetFeelGoodPct": 73.1,
      "sheetTotal70": 83.63,
      "sheetTotal65": 84.46,
      "sheetTrend70": 2.7,
      "sheetTrend65": 3.31,
      "sheetVfmPct": 79.2
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-seltos-turbo-dct-htx-a",
    "carId": "seltos",
    "variantName": "Turbo DCT HTX A",
    "fullName": "Seltos Turbo DCT HTX A",
    "onRoadPriceLakhs": 22.26,
    "priceBracket": "22-23L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 158,
    "torqueNm": 253,
    "transmission": "DCT",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Seltos Turbo DCT",
    "enginePerformanceScore": 9.48,
    "transmissionScore": 7.3,
    "cylinders": 4,
    "dctClutchType": "dry",
    "verifiedScores": {
      "coreProfileName": "Seltos Turbo DCT",
      "core": {
        "reliability": 7.25,
        "enginePerformance": 9.48,
        "legroom": 9.22,
        "rearSeatWidth": 9,
        "headroom": 6.1,
        "bootspace": 9.3,
        "interiorQuality": 10,
        "rideComfort": 9,
        "handlingStability": 7.75,
        "fuelEfficiency": 4.5,
        "nvhLevels": 9,
        "safety": 9.62,
        "groundClearance": 8,
        "transmission": 7.3
      },
      "mustHave": {
        "infotainment": {
          "raw": 10,
          "weighted": 250,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (10/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto-Dimming"
        },
        "rainSensingWiper": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 10,
          "weighted": 200,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (10/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 10,
          "weighted": 30,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (10/10)"
        }
      },
      "sheetCore65": 54.72,
      "sheetCorePct": 84.18,
      "sheetMustHave30": 29.3,
      "sheetMustHavePct": 97.67,
      "sheetFeelGood20": 14.62,
      "sheetFeelGoodPct": 73.1,
      "sheetTotal70": 85.77,
      "sheetTotal65": 86.45,
      "sheetTrend70": 3.31,
      "sheetTrend65": 3.73,
      "sheetVfmPct": 77.68
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-harrier-turbo-tc-adventure-x-plus",
    "carId": "harrier",
    "variantName": "Turbo TC Adventure X+",
    "fullName": "Harrier Turbo TC Adventure X+",
    "onRoadPriceLakhs": 22.26,
    "priceBracket": "22-23L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 168,
    "torqueNm": 280,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Harrier Turbo TC",
    "enginePerformanceScore": 10.24,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Harrier Turbo TC",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 10.24,
        "legroom": 10.13,
        "rearSeatWidth": 13.6,
        "headroom": 9.9,
        "bootspace": 9.2,
        "interiorQuality": 8.75,
        "rideComfort": 9,
        "handlingStability": 8.75,
        "fuelEfficiency": 3,
        "nvhLevels": 8.75,
        "safety": 9.53,
        "groundClearance": 8.5,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.5,
          "weighted": 237.5,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 8,
          "weighted": 120,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (8/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 12,
          "statusLabel": "Front Only"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 8,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (8/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 9,
          "statusLabel": "Absent"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (10/10)"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 8,
          "weighted": 160,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (8/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 10,
          "statusLabel": "Absent"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 54.94,
      "sheetCorePct": 84.53,
      "sheetMustHave30": 27.475,
      "sheetMustHavePct": 91.58,
      "sheetFeelGood20": 9.44,
      "sheetFeelGoodPct": 47.2,
      "sheetTotal70": 82.21,
      "sheetTotal65": 82.56,
      "sheetTrend70": -0.25,
      "sheetTrend65": -0.17,
      "sheetVfmPct": 74.18
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-sierra-turbo-tc-accomplished",
    "carId": "sierra",
    "variantName": "Turbo TC Accomplished",
    "fullName": "Sierra Turbo TC Accomplished",
    "onRoadPriceLakhs": 23.17,
    "priceBracket": "23-24L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 158,
    "torqueNm": 255,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "Sierra Turbo TC",
    "enginePerformanceScore": 9.51,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "Sierra Turbo TC",
      "core": {
        "reliability": 5.75,
        "enginePerformance": 9.51,
        "legroom": 9.54,
        "rearSeatWidth": 9.55,
        "headroom": 9.8,
        "bootspace": 8.8,
        "interiorQuality": 9,
        "rideComfort": 9,
        "handlingStability": 7.25,
        "fuelEfficiency": 3.5,
        "nvhLevels": 7.75,
        "safety": 9.74,
        "groundClearance": 8.5,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 9.75,
          "weighted": 243.75,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 10,
          "weighted": 160,
          "maxWeight": 16,
          "statusLabel": "EPB + Auto Hold"
        },
        "alloyWheels": {
          "raw": 10.5,
          "weighted": 157.5,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (10.5/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 8,
          "weighted": 64,
          "maxWeight": 8,
          "statusLabel": "Fog Lights (8/10)"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Paddles + Manual"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (10/10)"
        },
        "windowSunblinds": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Rear Sunblinds"
        },
        "corneringLights": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Included"
        },
        "driveModes": {
          "raw": 8,
          "weighted": 40,
          "maxWeight": 5,
          "statusLabel": "Drive Modes (8/10)"
        },
        "ventilatedSeats": {
          "raw": 8,
          "weighted": 200,
          "maxWeight": 25,
          "statusLabel": "Ventilated Seats (8/10)"
        },
        "adas": {
          "raw": 10,
          "weighted": 200,
          "maxWeight": 20,
          "statusLabel": "ADAS Rubric (10/10)"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 8,
          "weighted": 56,
          "maxWeight": 7,
          "statusLabel": "Powered Tailgate (8/10)"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 5,
          "statusLabel": "Extended Thigh Support"
        },
        "terrainModes": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Terrain Modes"
        },
        "airPurifier": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "ambientLights": {
          "raw": 10,
          "weighted": 30,
          "maxWeight": 3,
          "statusLabel": "Ambient Lights (10/10)"
        }
      },
      "sheetCore65": 52.21,
      "sheetCorePct": 80.32,
      "sheetMustHave30": 29.1525,
      "sheetMustHavePct": 97.18,
      "sheetFeelGood20": 16.98,
      "sheetFeelGoodPct": 84.9,
      "sheetTotal70": 84.15,
      "sheetTotal65": 84.99,
      "sheetTrend70": 0.26,
      "sheetTrend65": 0.78,
      "sheetVfmPct": 73.36
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  {
    "id": "v-7xo-turbo-tc-ax7",
    "carId": "7xo",
    "variantName": "Turbo TC AX7",
    "fullName": "7XO Turbo TC AX7",
    "onRoadPriceLakhs": 24.18,
    "priceBracket": "24-25L",
    "powertrain": "Turbo Petrol",
    "powerBhp": 200,
    "torqueNm": 380,
    "transmission": "TC",
    "csvCategories": [
      "Variant Scoring (Verified)"
    ],
    "isVerified": true,
    "dataSource": "verified",
    "coreProfileName": "7XO Turbo TC",
    "enginePerformanceScore": 12.94,
    "transmissionScore": 9.7,
    "cylinders": 4,
    "verifiedScores": {
      "coreProfileName": "7XO Turbo TC",
      "core": {
        "reliability": 6.5,
        "enginePerformance": 12.94,
        "legroom": 9.64,
        "rearSeatWidth": 12,
        "headroom": 11,
        "bootspace": 14.1,
        "interiorQuality": 9,
        "rideComfort": 9.5,
        "handlingStability": 8.25,
        "fuelEfficiency": 3,
        "nvhLevels": 9,
        "safety": 9.69,
        "groundClearance": 8,
        "transmission": 9.7
      },
      "mustHave": {
        "infotainment": {
          "raw": 11,
          "weighted": 275,
          "maxWeight": 25,
          "statusLabel": "10\"+ / Branded"
        },
        "rearAc": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "pushStartKeyless": {
          "raw": 10,
          "weighted": 180,
          "maxWeight": 18,
          "statusLabel": "Included"
        },
        "camera360": {
          "raw": 11,
          "weighted": 330,
          "maxWeight": 30,
          "statusLabel": "360° Camera"
        },
        "epbAutoHold": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 16,
          "statusLabel": "Absent"
        },
        "alloyWheels": {
          "raw": 9.5,
          "weighted": 142.5,
          "maxWeight": 15,
          "statusLabel": "Wheels Rubric (9.5/10)"
        },
        "cruiseControl": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Included"
        },
        "autoAc": {
          "raw": 10,
          "weighted": 150,
          "maxWeight": 15,
          "statusLabel": "Auto Climate (10/10)"
        },
        "autoFoldingOrvm": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Auto Folding"
        },
        "armrest": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Front & Rear"
        },
        "adjRearHeadrests": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 10,
          "statusLabel": "Adjustable"
        },
        "autoHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 8,
          "statusLabel": "Auto Headlamps"
        },
        "splitRearSeats": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "60:40 Split"
        },
        "ledHeadlamps": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 15,
          "statusLabel": "Lighting Rubric (10/10)"
        },
        "allWheelDisc": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "4-Wheel Disc"
        },
        "driverSeatHeight": {
          "raw": 10,
          "weighted": 120,
          "maxWeight": 12,
          "statusLabel": "Height Adjustable"
        },
        "hillAssist": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Hill Assist (10/10)"
        },
        "telescopicSteering": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Tilt & Telescopic"
        },
        "rearWiperWasher": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Included"
        },
        "rearDefogger": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "fogLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "blindSpotMonitor": {
          "raw": 10,
          "weighted": 80,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "tpms": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Included (10/10)"
        }
      },
      "feelGood": {
        "panoramicSunroof": {
          "raw": 10,
          "weighted": 300,
          "maxWeight": 30,
          "statusLabel": "Panoramic Sunroof"
        },
        "paddleShifter": {
          "raw": 10,
          "weighted": 50,
          "maxWeight": 8,
          "statusLabel": "Manual / Paddle Only"
        },
        "rearMiddleHeadrest": {
          "raw": 10,
          "weighted": 90,
          "maxWeight": 9,
          "statusLabel": "Included"
        },
        "autoDimmingIrvm": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 8,
          "statusLabel": "Absent"
        },
        "rainSensingWiper": {
          "raw": 10,
          "weighted": 70,
          "maxWeight": 7,
          "statusLabel": "Included"
        },
        "dashcam": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "typeCWirelessCharger": {
          "raw": 6,
          "weighted": 42,
          "maxWeight": 7,
          "statusLabel": "F&R Type-C + Wireless (6/10)"
        },
        "windowSunblinds": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 6,
          "statusLabel": "Absent"
        },
        "corneringLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "driveModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "ventilatedSeats": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 25,
          "statusLabel": "Absent"
        },
        "adas": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 20,
          "statusLabel": "Absent"
        },
        "leatherette": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Leatherette"
        },
        "rearSeatRecline": {
          "raw": 10,
          "weighted": 100,
          "maxWeight": 10,
          "statusLabel": "Reclining Rear"
        },
        "electricSeatMemory": {
          "raw": 9,
          "weighted": 72,
          "maxWeight": 8,
          "statusLabel": "Powered / Memory (9/10)"
        },
        "electricTailgate": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 7,
          "statusLabel": "Absent"
        },
        "dualZoneAc": {
          "raw": 10,
          "weighted": 60,
          "maxWeight": 6,
          "statusLabel": "Dual-Zone AC"
        },
        "oneTouchWindows": {
          "raw": 5,
          "weighted": 30,
          "maxWeight": 6,
          "statusLabel": "One-Touch Windows (5/10)"
        },
        "extendedThighSupport": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 5,
          "statusLabel": "Absent"
        },
        "terrainModes": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 4,
          "statusLabel": "Absent"
        },
        "airPurifier": {
          "raw": 10,
          "weighted": 40,
          "maxWeight": 4,
          "statusLabel": "Air Purifier"
        },
        "ambientLights": {
          "raw": 0,
          "weighted": 0,
          "maxWeight": 3,
          "statusLabel": "Absent"
        }
      },
      "sheetCore65": 58.51,
      "sheetCorePct": 90.01,
      "sheetMustHave30": 27.375,
      "sheetMustHavePct": 91.25,
      "sheetFeelGood20": 9.54,
      "sheetFeelGoodPct": 47.7,
      "sheetTotal70": 86.03,
      "sheetTotal65": 86.09,
      "sheetTrend70": 0.61,
      "sheetTrend65": 0.3,
      "sheetVfmPct": 71.2
    },
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": false,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  }
];

export const VERIFIED_CAR_IDS = new Set<string>(["punch-ev","nexon-ev","syros-ev","3xo-ev","punch","3xo","magnite","sonet","nexon","kylaq","brezza","venue","kushaq","seltos","sierra","duster","victoris","grand-vitara","elevate","thar-roxx","harrier","7xo"]);
