import type { FeelGoodInputMap, MustHaveInputMap, VariantRubrics } from '../types/car';

export interface CarwaleVariantSyncEntry {
  sourceUrl: string;
  versionId: number;
  matchedVersionName: string;
  rubrics?: VariantRubrics;
  mustHave?: MustHaveInputMap;
  feelGood?: FeelGoodInputMap;
}

/** Direct CarWale model pages for all 58 catalog models. */
export const CARWALE_MODEL_URLS: Record<string, string> = {
  "baleno": "https://www.carwale.com/maruti-suzuki-cars/baleno/",
  "swift": "https://www.carwale.com/maruti-suzuki-cars/swift/",
  "wagonr": "https://www.carwale.com/maruti-suzuki-cars/wagon-r/",
  "fronx": "https://www.carwale.com/maruti-suzuki-cars/fronx/",
  "tiago": "https://www.carwale.com/tata-cars/tiago/",
  "tiago-ev": "https://www.carwale.com/tata-cars/tiago-ev/",
  "altroz": "https://www.carwale.com/tata-cars/altroz/",
  "i10": "https://www.carwale.com/hyundai-cars/grand-i10-nios/",
  "i20": "https://www.carwale.com/hyundai-cars/i20/",
  "exter": "https://www.carwale.com/hyundai-cars/exter/",
  "punch": "https://www.carwale.com/tata-cars/punch/",
  "punch-ev": "https://www.carwale.com/tata-cars/punch-ev/",
  "aeris": "https://www.carwale.com/tata-cars/aeris/",
  "amaze": "https://www.carwale.com/honda-cars/amaze/",
  "city": "https://www.carwale.com/honda-cars/city/",
  "slavia": "https://www.carwale.com/skoda-cars/slavia/",
  "verna": "https://www.carwale.com/hyundai-cars/verna/",
  "virtus": "https://www.carwale.com/volkswagen-cars/virtus/",
  "magnite": "https://www.carwale.com/nissan-cars/magnite/",
  "kylaq": "https://www.carwale.com/skoda-cars/kylaq/",
  "sonet": "https://www.carwale.com/kia-cars/sonet/",
  "venue": "https://www.carwale.com/hyundai-cars/venue/",
  "bayon": "https://www.carwale.com/hyundai-cars/bayon/",
  "brezza": "https://www.carwale.com/maruti-suzuki-cars/brezza/",
  "3xo": "https://www.carwale.com/mahindra-cars/xuv-3xo/",
  "nexon": "https://www.carwale.com/tata-cars/nexon/",
  "nexon-ev": "https://www.carwale.com/tata-cars/nexon-ev/",
  "syros-ev": "https://www.carwale.com/kia-cars/syros-ev/",
  "creta": "https://www.carwale.com/hyundai-cars/creta/",
  "seltos": "https://www.carwale.com/kia-cars/seltos/",
  "grand-vitara": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/",
  "hyryder": "https://www.carwale.com/toyota-cars/urban-cruiser-hyryder/",
  "victoris": "https://www.carwale.com/maruti-suzuki-cars/victoris/",
  "elevate": "https://www.carwale.com/honda-cars/elevate/",
  "duster": "https://www.carwale.com/renault-cars/duster/",
  "sierra": "https://www.carwale.com/tata-cars/sierra/",
  "thar": "https://www.carwale.com/mahindra-cars/thar/",
  "thar-roxx": "https://www.carwale.com/mahindra-cars/thar-roxx/",
  "triber": "https://www.carwale.com/renault-cars/triber/",
  "rumion": "https://www.carwale.com/toyota-cars/rumion/",
  "carens": "https://www.carwale.com/kia-cars/carens/",
  "xl6": "https://www.carwale.com/maruti-suzuki-cars/xl6/",
  "clavis": "https://www.carwale.com/kia-cars/carens-clavis/",
  "alcazar": "https://www.carwale.com/hyundai-cars/alcazar/",
  "7xo": "https://www.carwale.com/mahindra-cars/xuv-7xo/",
  "safari": "https://www.carwale.com/tata-cars/safari/",
  "hycross": "https://www.carwale.com/toyota-cars/innova-hycross/",
  "3xo-ev": "https://www.carwale.com/mahindra-cars/xuv-3xo-ev/",
  "kushaq": "https://www.carwale.com/skoda-cars/kushaq/",
  "harrier": "https://www.carwale.com/tata-cars/harrier/",
  "curvv": "https://www.carwale.com/tata-cars/curvv/",
  "basalt-x": "https://www.carwale.com/citroen-cars/basalt/",
  "syros": "https://www.carwale.com/kia-cars/syros/",
  "jimny": "https://www.carwale.com/maruti-suzuki-cars/jimny/",
  "hector-plus": "https://www.carwale.com/mg-cars/hector-plus/",
  "scorpio-n": "https://www.carwale.com/mahindra-cars/scorpio-n/",
  "crysta": "https://www.carwale.com/toyota-cars/innova-crysta/",
  "invicto": "https://www.carwale.com/maruti-suzuki-cars/invicto/"
};

/** Auto-fetched CarWale variant links and parsed feature specs (verified variants store link only). */
export const CARWALE_VARIANT_SYNC: Record<string, CarwaleVariantSyncEntry> = {
  "duster-emotion-hybrid": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/emotion/#vid=23285",
    "versionId": 23285,
    "matchedVersionName": "Emotion Hybrid (Electric + Petrol) 1.8L Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "v-punch-ev-40-empowered": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch-ev/empowered/#vid=23379",
    "versionId": 23379,
    "matchedVersionName": "Empowered  40.0 kWh"
  },
  "v-punch-ev-40-empowered-plus-s": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch-ev/empowered-plus-s/#vid=23385",
    "versionId": 23385,
    "matchedVersionName": "Empowered Plus S 40.0 kWh"
  },
  "v-nexon-ev-45-creative": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon-ev/creative/#vid=18457",
    "versionId": 18457,
    "matchedVersionName": "Creative 45.0 kWh"
  },
  "v-nexon-ev-45-fearless": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon-ev/fearless/#vid=18459",
    "versionId": 18459,
    "matchedVersionName": "Fearless 45.0 kWh"
  },
  "v-syros-ev-42-htk": {
    "sourceUrl": "https://www.carwale.com/kia-cars/syros-ev/htk/#vid=24718",
    "versionId": 24718,
    "matchedVersionName": "HTK 42.0 kWh"
  },
  "v-3xo-ev-39-ax5": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo-ev/ax5/#vid=23105",
    "versionId": 23105,
    "matchedVersionName": "AX5 39.4 kWh with No Charger"
  },
  "v-nexon-ev-45-empowered": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon-ev/empowered/#vid=18461",
    "versionId": 18461,
    "matchedVersionName": "Empowered 45.0 kWh"
  },
  "v-punch-na-amt-adventure": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/adventure/#vid=23161",
    "versionId": 23161,
    "matchedVersionName": "Adventure Petrol Automatic"
  },
  "v-3xo-mpfi-mt-revx-m": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/revx-m/#vid=21200",
    "versionId": 21200,
    "matchedVersionName": "REVX M Petrol 1.2L Turbo Manual Dual Tone"
  },
  "v-punch-na-amt-accomplished": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/accomplished/#vid=23163",
    "versionId": 23163,
    "matchedVersionName": "Accomplished  Petrol Automatic"
  },
  "v-magnite-turbo-mt-tekna": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/tekna/#vid=18587",
    "versionId": 18587,
    "matchedVersionName": "Tekna Petrol Turbo Manual"
  },
  "v-sonet-dct-htk-o": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/htk-o/#vid=23578",
    "versionId": 23578,
    "matchedVersionName": "HTK (O) Petrol 1.0L Turbo Automatic (DCT)"
  },
  "v-nexon-mt-creative": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative/#vid=19529",
    "versionId": 19529,
    "matchedVersionName": "Creative Petrol 1.2L Turbo 6 Speed Manual"
  },
  "v-kylaq-tc-signature": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kylaq/signature/#vid=18827",
    "versionId": 18827,
    "matchedVersionName": "Signature Petrol Turbo Automatic (TC)"
  },
  "v-magnite-turbo-cvt-tekna": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/tekna/#vid=18595",
    "versionId": 18595,
    "matchedVersionName": "Tekna Petrol Turbo Automatic (CVT)"
  },
  "v-brezza-na-tc-vxi": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/brezza/vxi/#vid=24758",
    "versionId": 24758,
    "matchedVersionName": "Vxi Petrol 1.5L Automatic"
  },
  "v-venue-turbo-dct-hx-5": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-5/#vid=22487",
    "versionId": 22487,
    "matchedVersionName": "HX 5 Petrol 1.0L Turbo Automatic (DCT)"
  },
  "v-nexon-amt-creative-plus-s": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative-plus-s/#vid=19551",
    "versionId": 19551,
    "matchedVersionName": "Creative Plus (S) Petrol 1.2L Turbo Automatic (AMT)"
  },
  "v-kylaq-tc-signature-plus": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kylaq/signature-plus/#vid=18829",
    "versionId": 18829,
    "matchedVersionName": "Signature Plus Petrol Turbo Automatic (TC)"
  },
  "v-brezza-na-tc-zxi": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/brezza/zxi/#vid=24760",
    "versionId": 24760,
    "matchedVersionName": "Zxi Petrol 1.5L Automatic"
  },
  "v-3xo-turbo-tc-revx-a": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/revx-a/#vid=21206",
    "versionId": 21206,
    "matchedVersionName": "REVX A Petrol 1.2L Turbo Automatic (TC) Dual Tone"
  },
  "v-nexon-dct-creative-plus-ps-camo": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative-plus-ps/#vid=19557",
    "versionId": 19557,
    "matchedVersionName": "Creative Plus (PS) Petrol 1.2L Turbo Automatic (DCT) Dual Tone"
  },
  "v-venue-turbo-dct-hx-8": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-8/#vid=22471",
    "versionId": 22471,
    "matchedVersionName": "HX 8 Petrol 1.0L Turbo Automatic (DCT)"
  },
  "v-3xo-turbo-tc-ax5l": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax5l/#vid=17143",
    "versionId": 17143,
    "matchedVersionName": "AX5L Petrol 1.2L Turbo Automatic (TC)"
  },
  "v-venue-turbo-dct-hx10": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-10/#vid=23876",
    "versionId": 23876,
    "matchedVersionName": "HX 10 Petrol 1.0L Turbo Automatic (DCT)"
  },
  "v-kushaq-mt-classic-plus": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kushaq/classic-plus/#vid=23219",
    "versionId": 23219,
    "matchedVersionName": "Classic Plus Petrol 1.0L Turbo Manual"
  },
  "v-seltos-na-mt-hte": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/hte/#vid=22753",
    "versionId": 22753,
    "matchedVersionName": "HTE Petrol 1.5L Manual"
  },
  "v-sierra-na-mt-smart-plus": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/smart-plus/#vid=19367",
    "versionId": 19367,
    "matchedVersionName": "Smart Plus Petrol 1.5L Manual"
  },
  "v-duster-mt-evolution": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/evolution/#vid=15739",
    "versionId": 15739,
    "matchedVersionName": "Evolution Petrol 1.0L Turbo Manual"
  },
  "v-kushaq-tc-classic-plus": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kushaq/classic-plus/#vid=23616",
    "versionId": 23616,
    "matchedVersionName": "Classic Plus Petrol 1.0L Turbo Automatic (TC)"
  },
  "v-sierra-na-mt-pure": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure/#vid=22543",
    "versionId": 22543,
    "matchedVersionName": "Pure Petrol 1.5L Manual"
  },
  "v-victoris-na-tc-vxi": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/vxi/#vid=21843",
    "versionId": 21843,
    "matchedVersionName": "VXi 2WD Petrol 1.5L Automatic (TC)"
  },
  "v-grand-vitara-tc-delta": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/delta/#vid=20353",
    "versionId": 20353,
    "matchedVersionName": "Delta 2WD Petrol 1.5L Automatic (TC)"
  },
  "v-seltos-na-mt-htk": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk/#vid=22757",
    "versionId": 22757,
    "matchedVersionName": "HTK Petrol 1.5L Manual"
  },
  "v-seltos-na-cvt-hte-o": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/hte-o/#vid=22819",
    "versionId": 22819,
    "matchedVersionName": "HTE (O) Petrol 1.5L Automatic (CVT)"
  },
  "v-elevate-cvt-v": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/v/#vid=24244",
    "versionId": 24244,
    "matchedVersionName": "V Petrol Automatic (CVT)"
  },
  "v-seltos-na-cvt-htk": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk/#vid=22821",
    "versionId": 22821,
    "matchedVersionName": "HTK Petrol 1.5L Automatic (CVT)"
  },
  "v-victoris-na-tc-zxi-o": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi-o/#vid=21847",
    "versionId": 21847,
    "matchedVersionName": "ZXi (O) 2WD Petrol 1.5L Automatic (TC)"
  },
  "v-duster-turbo-dct-adventure": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/adventure/#vid=24786",
    "versionId": 24786,
    "matchedVersionName": "Adventure Petrol 1.3L Turbo Automatic (DCT) Dual Tone"
  },
  "v-thar-roxx-tc-mx3": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/mx3/#vid=11389",
    "versionId": 11389,
    "matchedVersionName": "MX3 2WD Petrol 2.0L Turbo Automatic"
  },
  "v-seltos-na-cvt-htk-o": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk-o/#vid=22823",
    "versionId": 22823,
    "matchedVersionName": "HTK (O) Petrol 1.5L Automatic (CVT)"
  },
  "v-sierra-na-dct-pure-plus": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure-plus/#vid=22549",
    "versionId": 22549,
    "matchedVersionName": "Pure Plus Petrol 1.5L Automatic (DCT)"
  },
  "v-sierra-na-dct-pure-plus-l": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure-plus-l/#vid=25638",
    "versionId": 25638,
    "matchedVersionName": "Pure Plus L Petrol 1.5L Automatic (DCT)"
  },
  "v-seltos-turbo-dct-htk-o": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk-o/#vid=22843",
    "versionId": 22843,
    "matchedVersionName": "HTK (O) Petrol 1.5L Turbo Automatic (DCT)"
  },
  "v-elevate-cvt-zx": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/zx/#vid=25952",
    "versionId": 25952,
    "matchedVersionName": "ZX Petrol Automatic (CVT)"
  },
  "v-sierra-na-dct-adventure": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/adventure/#vid=22711",
    "versionId": 22711,
    "matchedVersionName": "Adventure Petrol 1.5L Automatic (DCT)"
  },
  "v-duster-hybrid-evolution": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/evolution/#vid=26086",
    "versionId": 26086,
    "matchedVersionName": "Evolution Hybrid (Electric + Petrol) 1.8L Automatic"
  },
  "v-victoris-na-tc-zxi-plus-o": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi-plus-o/#vid=21851",
    "versionId": 21851,
    "matchedVersionName": "ZXi Plus (O) 2WD Petrol 1.5L Automatic (TC)"
  },
  "v-harrier-turbo-tc-pure-x": {
    "sourceUrl": "https://www.carwale.com/tata-cars/harrier/pure-x/#vid=22939",
    "versionId": 22939,
    "matchedVersionName": "Pure X Petrol 1.5L Turbo Automatic (TC)"
  },
  "v-sierra-turbo-tc-adventure-plus": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/adventure-plus/#vid=19369",
    "versionId": 19369,
    "matchedVersionName": "Adventure Plus Petrol 1.5L Turbo Automatic (TC) Hyperion GDI"
  },
  "v-seltos-na-cvt-htx-a": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htx-a/#vid=22827",
    "versionId": 22827,
    "matchedVersionName": "HTX (A) Petrol 1.5L Automatic (CVT)"
  },
  "v-seltos-turbo-dct-htx-a": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htx-a/#vid=22847",
    "versionId": 22847,
    "matchedVersionName": "HTX (A) Petrol 1.5L Turbo Automatic (DCT)"
  },
  "v-harrier-turbo-tc-adventure-x-plus": {
    "sourceUrl": "https://www.carwale.com/tata-cars/harrier/adventure-x-plus-dark-edition/#vid=23003",
    "versionId": 23003,
    "matchedVersionName": "Adventure X Plus  Dark Edition Petrol 1.5L Turbo Automatic (TC)"
  },
  "v-sierra-turbo-tc-accomplished": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/accomplished/#vid=22713",
    "versionId": 22713,
    "matchedVersionName": "Accomplished  Petrol 1.5L Turbo Automatic (TC) Hyperion GDI"
  },
  "v-7xo-turbo-tc-ax7": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-7xo/ax7/#vid=23103",
    "versionId": 23103,
    "matchedVersionName": "AX7 2WD Petrol 2.0L Turbo Automatic 7 STR"
  },
  "baleno-sigma-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/sigma/#vid=25220",
    "versionId": 25220,
    "matchedVersionName": "Sigma Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "swift-lxi-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/swift/lxi/#vid=26014",
    "versionId": 26014,
    "matchedVersionName": "LXi Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "wagonr-zxi-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/wagon-r/zxi/#vid=20447",
    "versionId": 20447,
    "matchedVersionName": "ZXi Petrol 1.2L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "tiago-smart-cng-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/smart/#vid=24308",
    "versionId": 24308,
    "matchedVersionName": "Smart CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "adjRearHeadrests": true,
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
  "tiago-pure-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/pure/#vid=24320",
    "versionId": 24320,
    "matchedVersionName": "Pure Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "tiago-pure-plus-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/pure-plus/#vid=24316",
    "versionId": 24316,
    "matchedVersionName": "Pure Plus Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "aeris-smart-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/smart/#vid=25678",
    "versionId": 25678,
    "matchedVersionName": "Smart Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "adjRearHeadrests": true,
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
  "triber-authentic-mt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/triber/authentic/#vid=24040",
    "versionId": 24040,
    "matchedVersionName": "Authentic Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
        "taillights": "connected_led"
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
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "ambientLights": true
    }
  },
  "exter-hx3-amt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/exter/hx-3/#vid=23646",
    "versionId": 23646,
    "matchedVersionName": "HX 3 Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "tiago-pure-plus-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/pure-plus/#vid=24312",
    "versionId": 24312,
    "matchedVersionName": "Pure Plus Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "i10-sportz-amt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/grand-i10-nios/sportz/#vid=15783",
    "versionId": 15783,
    "matchedVersionName": "Sportz Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "tiago-pure-plus-a-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/pure-plus-a/#vid=24314",
    "versionId": 24314,
    "matchedVersionName": "Pure Plus A CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "fronx-sigma-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/fronx/sigma/#vid=21394",
    "versionId": 21394,
    "matchedVersionName": "Sigma Petrol 1.2L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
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
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "magnite-visia-cng-mt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/visia-plus/#vid=20896",
    "versionId": 20896,
    "matchedVersionName": "Visia Plus CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "tiago-ev-smart": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago-ev/smart/#vid=23500",
    "versionId": 23500,
    "matchedVersionName": "Smart 19.2 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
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
      "tpms": true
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
      "driveModes": true,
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
  "aeris-pure-plus-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/pure-plus/#vid=24428",
    "versionId": 24428,
    "matchedVersionName": "Pure Plus Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
  "triber-evolution-mt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/triber/evolution/#vid=24036",
    "versionId": 24036,
    "matchedVersionName": "Evolution Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "ambientLights": true
    }
  },
  "wagonr-zxi-plus-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/wagon-r/zxi-plus/#vid=20451",
    "versionId": 20451,
    "matchedVersionName": "ZXi Plus Petrol 1.2L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "magnite-nconnecta-mt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/n-connecta/#vid=18569",
    "versionId": 18569,
    "matchedVersionName": "N-Connecta Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "punch-pure-plus-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/pure-plus/#vid=23157",
    "versionId": 23157,
    "matchedVersionName": "Pure Plus Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "i20-sportz-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/i20/sportz/#vid=14929",
    "versionId": 14929,
    "matchedVersionName": "Sportz Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "tiago-creative-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/creative/#vid=24380",
    "versionId": 24380,
    "matchedVersionName": "Creative Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "tiago-ev-pure-plus": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago-ev/pure-plus/#vid=23502",
    "versionId": 23502,
    "matchedVersionName": "Pure Plus 19.2 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "aeris-pure-plus-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/pure-plus/#vid=25822",
    "versionId": 25822,
    "matchedVersionName": "Pure Plus Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
  "triber-techno-mt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/triber/techno/#vid=24038",
    "versionId": 24038,
    "matchedVersionName": "Techno Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "punch-adv-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/adventure/#vid=23139",
    "versionId": 23139,
    "matchedVersionName": "Adventure Petrol Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "fronx-delta-plus-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/fronx/delta-plus/#vid=21404",
    "versionId": 21404,
    "matchedVersionName": "Delta Plus Petrol 1.2L Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "altroz-pure-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/pure/#vid=20849",
    "versionId": 20849,
    "matchedVersionName": "Pure Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "magnite-nconnecta-amt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/n-connecta/#vid=18579",
    "versionId": 18579,
    "matchedVersionName": "N-Connecta Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "tiago-ev-pure-plus-24": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago-ev/pure-plus/#vid=24376",
    "versionId": 24376,
    "matchedVersionName": "Pure Plus 24.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "aeris-accomplished-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/accomplished/#vid=25830",
    "versionId": 25830,
    "matchedVersionName": "Accomplished Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "triber-emotion-amt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/triber/emotion/#vid=24046",
    "versionId": 24046,
    "matchedVersionName": "Emotion Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "kylaq-signature-mt": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kylaq/signature/#vid=18811",
    "versionId": 18811,
    "matchedVersionName": "Signature Petrol Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "brezza-vxi-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/brezza/vxi/#vid=24752",
    "versionId": 24752,
    "matchedVersionName": "Vxi Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sonet-hte-o-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/hte-o/#vid=17017",
    "versionId": 17017,
    "matchedVersionName": "HTE (O) Diesel 1.5L Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "punch-ev-smart-plus-30": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch-ev/smart-plus/#vid=23373",
    "versionId": 23373,
    "matchedVersionName": "Smart Plus 30.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "amaze-zx-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/amaze/vx/#vid=19003",
    "versionId": 19003,
    "matchedVersionName": "VX Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "triber-emotion-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/triber/emotion/#vid=25304",
    "versionId": 25304,
    "matchedVersionName": "Emotion Petrol Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "i20-sportz-o-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/i20/sportz-o/#vid=20821",
    "versionId": 20821,
    "matchedVersionName": "Sportz (O) Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sonet-htk-o-imt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/htk-o/#vid=19209",
    "versionId": 19209,
    "matchedVersionName": "HTK (O) Petrol 1.0L Turbo Clutchless Manual (IMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "magnite-nconnecta-cvt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/n-connecta/#vid=18593",
    "versionId": 18593,
    "matchedVersionName": "N-Connecta Petrol Turbo Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "3xo-revx-m-o-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/revx-m-o/#vid=25652",
    "versionId": 25652,
    "matchedVersionName": "REVX M (O) Petrol 1.2L Turbo Automatic (TC) Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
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
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "brezza-vxi-cng-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/brezza/vxi/#vid=24822",
    "versionId": 24822,
    "matchedVersionName": "Vxi CNG 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sonet-htk-o-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/htk-o/#vid=17019",
    "versionId": 17019,
    "matchedVersionName": "HTK (O) Diesel 1.5L Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "punch-ev-smart-plus-40": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch-ev/smart-plus/#vid=23424",
    "versionId": 23424,
    "matchedVersionName": "Smart Plus 40.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "amaze-zx-cvt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/amaze/zx/#vid=19005",
    "versionId": 19005,
    "matchedVersionName": "ZX Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "rumion-e-mt": {
    "sourceUrl": "https://www.carwale.com/toyota-cars/rumion/e/#vid=23510",
    "versionId": 23510,
    "matchedVersionName": "E Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "thar-axt-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/axt/#vid=25756",
    "versionId": 25756,
    "matchedVersionName": "AXT 2WD Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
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
      "typeCWirelessCharger": "partial",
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
  "victoris-lxi-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/lxi/#vid=21831",
    "versionId": 21831,
    "matchedVersionName": "LXi 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
  "nexon-pure-plus-diesel-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/pure-plus/#vid=19625",
    "versionId": 19625,
    "matchedVersionName": "Pure Plus Diesel 1.5L Turbo Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "punch-ev-adv-40": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch-ev/adventure/#vid=23375",
    "versionId": 23375,
    "matchedVersionName": "Adventure 40.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "slavia-classic-plus-mt": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/classic-plus/#vid=25163",
    "versionId": 25163,
    "matchedVersionName": "Classic Plus Petrol 1.0L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": true,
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
  "carens-premium-o-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens/premium-o/#vid=16871",
    "versionId": 16871,
    "matchedVersionName": "Premium (O) Petrol 1.5L Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "creta-e-na-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/e/#vid=9371",
    "versionId": 9371,
    "matchedVersionName": "E Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "3xo-ax5l-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax5l/#vid=17141",
    "versionId": 17141,
    "matchedVersionName": "AX5L Petrol 1.2L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "venue-hx8-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-8/#vid=22453",
    "versionId": 22453,
    "matchedVersionName": "HX 8 Petrol 1.0L Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "3xo-ax5-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax5/#vid=17161",
    "versionId": 17161,
    "matchedVersionName": "AX5 Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "nexon-creative-plus-s-cng": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative-plus-s/#vid=22689",
    "versionId": 22689,
    "matchedVersionName": "Creative Plus (S) CNG 1.2L Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "nexon-ev-creative-30": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon-ev/creative-plus/#vid=14895",
    "versionId": 14895,
    "matchedVersionName": "Creative Plus 30.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "none_kit"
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
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "driveModes": true,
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
  "city-sv-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/city/sv/#vid=24092",
    "versionId": 24092,
    "matchedVersionName": "SV Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "xl6-zeta-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/xl6/zeta/#vid=21412",
    "versionId": 21412,
    "matchedVersionName": "Zeta Petrol Manual Smart Hybrid",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "venue-hx6-dct": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-6/#vid=22451",
    "versionId": 22451,
    "matchedVersionName": "HX 6 Petrol 1.0L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "thar-roxx-mx1-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/mx1/#vid=17939",
    "versionId": 17939,
    "matchedVersionName": "MX1 2WD Petrol 2.0L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "rearMiddleHeadrest": true,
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
  "gv-delta-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/delta/#vid=20351",
    "versionId": 20351,
    "matchedVersionName": "Delta 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "3xo-ax5-diesel-amt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax5/#vid=17163",
    "versionId": 17163,
    "matchedVersionName": "AX5 Diesel 1.5L Turbo Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "3xo-revx-a-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/revx-a/#vid=21204",
    "versionId": 21204,
    "matchedVersionName": "REVX A Petrol 1.2L Turbo Manual Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "nexon-ev-fearless-30": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon-ev/fearless/#vid=14909",
    "versionId": 14909,
    "matchedVersionName": "Fearless 30.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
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
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "slavia-classic-plus-tc": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/classic-plus/#vid=25183",
    "versionId": 25183,
    "matchedVersionName": "Classic Plus Petrol 1.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": true,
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
  "xl6-alpha-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/xl6/alpha/#vid=21418",
    "versionId": 21418,
    "matchedVersionName": "Alpha Petrol Manual Smart Hybrid",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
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
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "elevate-v-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/v/#vid=25940",
    "versionId": 25940,
    "matchedVersionName": "V Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
  "victoris-vxi-cng-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/vxi/#vid=21957",
    "versionId": 21957,
    "matchedVersionName": "VXi 2WD CNG 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
  "thar-lxt-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/lxt/#vid=25758",
    "versionId": 25758,
    "matchedVersionName": "LXT 2WD Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "nexon-fearless-plus-ps-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/fearless-plus-ps/#vid=19561",
    "versionId": 19561,
    "matchedVersionName": "Fearless Plus (PS) Petrol 1.2L Turbo Automatic (DCT) Dark Edition",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "seltos-hte-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/hte/#vid=22755",
    "versionId": 22755,
    "matchedVersionName": "HTE Diesel 1.5L Turbo Manual",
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
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "victoris-vxi": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/vxi/#vid=21833",
    "versionId": 21833,
    "matchedVersionName": "VXi 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
  "verna-hx6-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/verna/hx-6/#vid=23514",
    "versionId": 23514,
    "matchedVersionName": "HX 6 Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "clavis-hte-o-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/hte-o/#vid=20709",
    "versionId": 20709,
    "matchedVersionName": "HTE (O) Petrol 1.5L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "nexon-creative-ps-diesel-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative-plus-ps/#vid=19633",
    "versionId": 19633,
    "matchedVersionName": "Creative Plus (PS) Diesel 1.5L Turbo Automatic (AMT) Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "bayon-hx6-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/bayon/hx-6/#vid=25804",
    "versionId": 25804,
    "matchedVersionName": "HX 6 Petrol 1.5L Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "7xo-ax-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-7xo/ax/#vid=22795",
    "versionId": 22795,
    "matchedVersionName": "AX 2WD Petrol 2.0L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "gv-zeta-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/zeta/#vid=20355",
    "versionId": 20355,
    "matchedVersionName": "Zeta 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "venue-hx8-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-8/#vid=23546",
    "versionId": 23546,
    "matchedVersionName": "HX 8 Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "victoris-zxi": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi/#vid=21835",
    "versionId": 21835,
    "matchedVersionName": "ZXi 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "verna-hx6-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/verna/hx-6/#vid=23522",
    "versionId": 23522,
    "matchedVersionName": "HX 6 Petrol 1.5L Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "alcazar-executive-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/executive/#vid=21000",
    "versionId": 21000,
    "matchedVersionName": "Executive Petrol 1.5L Turbo 6 Speed Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "duster-adv-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/adventure/#vid=24788",
    "versionId": 24788,
    "matchedVersionName": "Adventure Petrol 1.3L Turbo Manual Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "thar-lxt-petrol-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/lxt/#vid=25760",
    "versionId": 25760,
    "matchedVersionName": "LXT 2WD Petrol 2.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "victoris-zxi-plus-o-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi-plus-o/#vid=21841",
    "versionId": 21841,
    "matchedVersionName": "ZXi Plus (O) 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "seltos-htk-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk/#vid=22759",
    "versionId": 22759,
    "matchedVersionName": "HTK Diesel 1.5L Turbo Manual",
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
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "gv-zeta-cng-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/zeta/#vid=21070",
    "versionId": 21070,
    "matchedVersionName": "Zeta 2WD CNG 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "slavia-sportline-tc": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/sportline/#vid=25173",
    "versionId": 25173,
    "matchedVersionName": "Sportline Petrol 1.0L Turbo Automatic (TC)",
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
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "clavis-hte-ex-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/hte-ex/#vid=23201",
    "versionId": 23201,
    "matchedVersionName": "HTE EX Diesel 1.5L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "7xo-ax-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-7xo/ax/#vid=22797",
    "versionId": 22797,
    "matchedVersionName": "AX 2WD Diesel 2.2L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sierra-adv-plus-na-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/adventure-plus/#vid=22707",
    "versionId": 22707,
    "matchedVersionName": "Adventure Plus Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "victoris-vxi-hybrid-ecvt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/vxi/#vid=21857",
    "versionId": 21857,
    "matchedVersionName": "VXi 2WD Hybrid (Electric + Petrol) 1.5L Automatic (e-CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
  "hyryder-g-cng-mt": {
    "sourceUrl": "https://www.carwale.com/toyota-cars/urban-cruiser-hyryder/g/#vid=20319",
    "versionId": 20319,
    "matchedVersionName": "G 2WD CNG 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "verna-hx8-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/verna/hx-8/#vid=23534",
    "versionId": 23534,
    "matchedVersionName": "HX 8 Petrol 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "duster-iconic-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/iconic/#vid=23618",
    "versionId": 23618,
    "matchedVersionName": "Iconic Petrol 1.3L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "seltos-htx-a-na-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htx-a/#vid=22811",
    "versionId": 22811,
    "matchedVersionName": "HTX (A) Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "elevate-zx-plus-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/zx-plus/#vid=24242",
    "versionId": 24242,
    "matchedVersionName": "ZX Plus Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "thar-roxx-mx3-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/mx3/#vid=17941",
    "versionId": 17941,
    "matchedVersionName": "MX3 2WD Diesel 2.2L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "verna-hx10-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/verna/hx-10/#vid=23518",
    "versionId": 23518,
    "matchedVersionName": "HX 10 Petrol 1.5L Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "clavis-htk-plus-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/htk-plus/#vid=20617",
    "versionId": 20617,
    "matchedVersionName": "HTK Plus Petrol 1.5L Turbo Automatic (DCT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "7xo-ax3-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-7xo/ax3/#vid=23031",
    "versionId": 23031,
    "matchedVersionName": "AX3 2WD Petrol 2.0L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "thar-roxx-ax3l-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/ax3-l/#vid=17943",
    "versionId": 17943,
    "matchedVersionName": "AX3 L 2WD Diesel 2.2L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sierra-accomplished-na-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/accomplished/#vid=22709",
    "versionId": 22709,
    "matchedVersionName": "Accomplished  Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "victoris-zxi-hybrid-ecvt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi/#vid=21859",
    "versionId": 21859,
    "matchedVersionName": "ZXi 2WD Hybrid (Electric + Petrol) 1.5L Automatic (e-CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "seltos-htk-o-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk-o/#vid=22861",
    "versionId": 22861,
    "matchedVersionName": "HTK (O) Diesel 1.5L Turbo Automatic (TC)",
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
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "city-zx-plus-cvt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/city/zx-plus/#vid=24100",
    "versionId": 24100,
    "matchedVersionName": "ZX Plus Petrol Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "clavis-htk-plus-o-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/htk-plus-o/#vid=20699",
    "versionId": 20699,
    "matchedVersionName": "HTK Plus (O) Petrol 1.5L Turbo Automatic (DCT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "elevate-zx-plus-cvt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/zx-plus/#vid=25950",
    "versionId": 25950,
    "matchedVersionName": "ZX Plus Petrol Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "safari-pure-x-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/safari/pure-x/#vid=21518",
    "versionId": 21518,
    "matchedVersionName": "Pure X Diesel 2.0L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "sierra-accomplished-dark-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/accomplished/#vid=25722",
    "versionId": 25722,
    "matchedVersionName": "Accomplished  Petrol 1.5L Manual Dark Edition",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "victoris-zxi-o-hybrid-ecvt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi-o/#vid=21861",
    "versionId": 21861,
    "matchedVersionName": "ZXi (O) 2WD Hybrid (Electric + Petrol) 1.5L Automatic (e-CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sierra-adv-plus-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/adventure-plus/#vid=22561",
    "versionId": 22561,
    "matchedVersionName": "Adventure Plus Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "verna-hx10-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/verna/hx-10/#vid=23530",
    "versionId": 23530,
    "matchedVersionName": "HX 10 Petrol 1.5L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "victoris-zxi-plus-hybrid-ecvt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi-plus/#vid=21863",
    "versionId": 21863,
    "matchedVersionName": "ZXi Plus 2WD Hybrid (Electric + Petrol) 1.5L Automatic (e-CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "safari-adv-x-plus-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/safari/adventure-x-plus/#vid=21520",
    "versionId": 21520,
    "matchedVersionName": "Adventure X Plus  Diesel 2.0L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "creta-king-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/king-edition/#vid=21817",
    "versionId": 21817,
    "matchedVersionName": "King Edition Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "memory",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "virtus-gt-plus-dct": {
    "sourceUrl": "https://www.carwale.com/volkswagen-cars/virtus/gt-plus/#vid=15283",
    "versionId": 15283,
    "matchedVersionName": "GT Plus Petrol 1.5L Turbo Automatic (DCT) Chrome",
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
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "clavis-htx-o-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/htx-o/#vid=22315",
    "versionId": 22315,
    "matchedVersionName": "HTX (O) Petrol 1.5L Turbo Automatic (DCT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "victoris-zxi-plus-o-hybrid-ecvt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/victoris/zxi-plus-o/#vid=21865",
    "versionId": 21865,
    "matchedVersionName": "ZXi Plus (O) 2WD Hybrid (Electric + Petrol) 1.5L Automatic (e-CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "seltos-gtx-a-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/gtx-a/#vid=22853",
    "versionId": 22853,
    "matchedVersionName": "GTX (A) Petrol 1.5L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "thar-roxx-ax7l-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/ax7-l/#vid=17955",
    "versionId": 17955,
    "matchedVersionName": "AX7 L 2WD Diesel 2.2L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "thar-roxx-ax7l-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/ax7-l/#vid=24534",
    "versionId": 24534,
    "matchedVersionName": "AX7 L 2WD Diesel 2.2L Turbo Automatic Mocha Intrs",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sierra-accomplished-plus-turbo-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/accomplished-plus/#vid=22715",
    "versionId": 22715,
    "matchedVersionName": "Accomplished Plus Petrol 1.5L Turbo Automatic (TC) Hyperion GDI",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "powered_gesture"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "7xo-ax7-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-7xo/ax7/#vid=23093",
    "versionId": 23093,
    "matchedVersionName": "AX7 2WD Diesel 2.2L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-rumion-e-mt": {
    "sourceUrl": "https://www.carwale.com/toyota-cars/rumion/e/#vid=23510",
    "versionId": 23510,
    "matchedVersionName": "E Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-carens-premium-o-diesel": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens/premium-o/#vid=22185",
    "versionId": 22185,
    "matchedVersionName": "Premium (O) Diesel 1.5L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-xl6-zeta-tc": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/xl6/zeta/#vid=21416",
    "versionId": 21416,
    "matchedVersionName": "Zeta Petrol Automatic Smart Hybrid",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-xl6-alpha-tc": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/xl6/alpha/#vid=21428",
    "versionId": 21428,
    "matchedVersionName": "Alpha Petrol Automatic Smart Hybrid",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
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
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-clavis-hte-ex-na-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/hte-ex/#vid=23195",
    "versionId": 23195,
    "matchedVersionName": "HTE EX Petrol 1.5L Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-clavis-htk-plus-o-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/htk-plus-o/#vid=20715",
    "versionId": 20715,
    "matchedVersionName": "HTK Plus (O) Petrol 1.5L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-clavis-htk-plus-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/htk-plus/#vid=20727",
    "versionId": 20727,
    "matchedVersionName": "HTK Plus Diesel 1.5L Turbo Automatic (TC) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-clavis-htx-plus-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/carens-clavis/htx-plus/#vid=20721",
    "versionId": 20721,
    "matchedVersionName": "HTX Plus Petrol 1.5L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-alcazar-executive-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/executive/#vid=21006",
    "versionId": 21006,
    "matchedVersionName": "Executive Diesel 1.5L Turbo 6 Speed Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-alcazar-prestige-dct": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/prestige/#vid=20970",
    "versionId": 20970,
    "matchedVersionName": "Prestige Petrol 1.5L Turbo Automatic (DCT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-alcazar-platinum-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/platinum/#vid=18069",
    "versionId": 18069,
    "matchedVersionName": "Platinum Petrol 1.5L Turbo 6 Speed Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-alcazar-corporate-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/corporate/#vid=20972",
    "versionId": 20972,
    "matchedVersionName": "Corporate Diesel 1.5L Turbo Automatic (TC) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-alcazar-platinum-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/platinum/#vid=18093",
    "versionId": 18093,
    "matchedVersionName": "Platinum Diesel 1.5L Turbo 6 Speed Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-alcazar-signature-dct": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/signature/#vid=21933",
    "versionId": 21933,
    "matchedVersionName": "Signature Petrol 1.5L Turbo Automatic (DCT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-alcazar-signature-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/alcazar/signature/#vid=21939",
    "versionId": 21939,
    "matchedVersionName": "Signature Diesel 1.5L Turbo Automatic (TC) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-7xo-ax7t-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-7xo/ax7-t/#vid=23075",
    "versionId": 23075,
    "matchedVersionName": "AX7 T 2WD Petrol 2.0L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "space_saver"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_only",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-safari-smart-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/safari/smart/#vid=22657",
    "versionId": 22657,
    "matchedVersionName": "Smart Petrol 1.5L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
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
  "sheet-safari-pure-x-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/safari/pure-x/#vid=22967",
    "versionId": 22967,
    "matchedVersionName": "Pure X Petrol 1.5L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "sheet-safari-adventure-x-plus-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/safari/adventure-x-plus-dark/#vid=22973",
    "versionId": 22973,
    "matchedVersionName": "Adventure X Plus Dark Petrol 1.5L Turbo Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-hector-plus-sharp-pro-mt": {
    "sourceUrl": "https://www.carwale.com/mg-cars/hector-plus/sharp-pro/#vid=22891",
    "versionId": 22891,
    "matchedVersionName": "Sharp Pro Petrol Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-hector-plus-sharp-pro-cvt": {
    "sourceUrl": "https://www.carwale.com/mg-cars/hector-plus/sharp-pro/#vid=22893",
    "versionId": 22893,
    "matchedVersionName": "Sharp Pro Petrol Turbo CVT Speed Automatic (CVT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-hector-plus-savvy-pro-cvt": {
    "sourceUrl": "https://www.carwale.com/mg-cars/hector-plus/savvy-pro/#vid=22895",
    "versionId": 22895,
    "matchedVersionName": "Savvy Pro Petrol Turbo CVT Speed Automatic (CVT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-scorpio-n-z2-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/scorpio-n/z2/#vid=24892",
    "versionId": 24892,
    "matchedVersionName": "Z2 2WD Petrol 2.0L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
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
      "rearMiddleHeadrest": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-scorpio-n-z8s-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/scorpio-n/z8-s/#vid=24900",
    "versionId": 24900,
    "matchedVersionName": "Z8 S 2WD Petrol 2.0L Turbo Automatic (TC) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-scorpio-n-z8t-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/scorpio-n/z8-t/#vid=24904",
    "versionId": 24904,
    "matchedVersionName": "Z8 T 2WD Petrol 2.0L Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_only",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-scorpio-n-z8l-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/scorpio-n/z8-l/#vid=25012",
    "versionId": 25012,
    "matchedVersionName": "Z8 L 2WD Petrol 2.0L Turbo Automatic (TC) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_only",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-crysta-gx-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/toyota-cars/innova-crysta/gx/#vid=24396",
    "versionId": 24396,
    "matchedVersionName": "GX Diesel Turbo Manual 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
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
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-hycross-gx-cvt": {
    "sourceUrl": "https://www.carwale.com/toyota-cars/innova-hycross/gx/#vid=26290",
    "versionId": 26290,
    "matchedVersionName": "GX Petrol Automatic (CVT) 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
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
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-invicto-zeta-plus-hybrid": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/invicto/zeta-plus/#vid=14361",
    "versionId": 14361,
    "matchedVersionName": "Zeta Plus Hybrid (Electric + Petrol) Automatic 7 STR",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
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
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-tiago-ev-creative-plus-24": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago-ev/creative-plus/#vid=23504",
    "versionId": 23504,
    "matchedVersionName": "Creative Plus 24.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-nexon-ev-empowered-plusa-45": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon-ev/empowered-plus-a/#vid=22019",
    "versionId": 22019,
    "matchedVersionName": "Empowered Plus A  45.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-syros-ev-htx-42": {
    "sourceUrl": "https://www.carwale.com/kia-cars/syros-ev/htx/#vid=24720",
    "versionId": 24720,
    "matchedVersionName": "HTX 42.0 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-syros-ev-x-line-51": {
    "sourceUrl": "https://www.carwale.com/kia-cars/syros-ev/x-line-er/#vid=24726",
    "versionId": 24726,
    "matchedVersionName": "X-Line ER 51.4 kWh",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-3xo-ev-ax7l-39": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo-ev/ax7-l/#vid=23107",
    "versionId": 23107,
    "matchedVersionName": "AX7 L 39.4 kWh with No Charger",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-tiago-pure-plusa-cng-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/tiago/pure-plus-a/#vid=24384",
    "versionId": 24384,
    "matchedVersionName": "Pure Plus A CNG Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-swift-zxi-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/swift/zxi/#vid=26032",
    "versionId": 26032,
    "matchedVersionName": "ZXi Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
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
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-swift-zxi-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/swift/zxi/#vid=26020",
    "versionId": 26020,
    "matchedVersionName": "ZXi Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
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
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-swift-zxi-cng-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/swift/zxi/#vid=18231",
    "versionId": 18231,
    "matchedVersionName": "ZXi CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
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
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-swift-zxi-plus-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/swift/zxi-plus/#vid=26026",
    "versionId": 26026,
    "matchedVersionName": "ZXi Plus Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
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
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-swift-zxi-cng-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/swift/zxi/#vid=25682",
    "versionId": 25682,
    "matchedVersionName": "ZXi CNG Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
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
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-i10-sportz-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/grand-i10-nios/sportz/#vid=15773",
    "versionId": 15773,
    "matchedVersionName": "Sportz Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-i10-sportz-cng-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/grand-i10-nios/sportz/#vid=15785",
    "versionId": 15785,
    "matchedVersionName": "Sportz CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-i10-asta-amt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/grand-i10-nios/asta/#vid=23840",
    "versionId": 23840,
    "matchedVersionName": "Asta Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-i20-asta-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/i20/asta/#vid=21921",
    "versionId": 21921,
    "matchedVersionName": "Asta Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-i20-asta-o-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/i20/asta-o/#vid=21925",
    "versionId": 21925,
    "matchedVersionName": "Asta (O) Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-altroz-pure-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/pure/#vid=20761",
    "versionId": 20761,
    "matchedVersionName": "Pure Petrol 1.2L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "sheet-altroz-pure-s-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/pure-s/#vid=20859",
    "versionId": 20859,
    "matchedVersionName": "Pure S Petrol 1.2L Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "sheet-altroz-pure-cng-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/pure/#vid=20769",
    "versionId": 20769,
    "matchedVersionName": "Pure CNG 1.2L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "sheet-altroz-creative-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/creative/#vid=20861",
    "versionId": 20861,
    "matchedVersionName": "Creative Petrol 1.2L Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-altroz-pure-cng-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/pure/#vid=24200",
    "versionId": 24200,
    "matchedVersionName": "Pure CNG 1.2L Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
  "sheet-altroz-creative-s-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/creative-s/#vid=20875",
    "versionId": 20875,
    "matchedVersionName": "Creative S Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-altroz-accomplished-s-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/altroz/accomplished-s/#vid=20867",
    "versionId": 20867,
    "matchedVersionName": "Accomplished S Petrol 1.2L Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-baleno-zeta-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/zeta/#vid=25230",
    "versionId": 25230,
    "matchedVersionName": "Zeta Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-baleno-zeta-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/zeta/#vid=25228",
    "versionId": 25228,
    "matchedVersionName": "Zeta Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-baleno-zeta-cng-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/zeta/#vid=25238",
    "versionId": 25238,
    "matchedVersionName": "Zeta CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-baleno-alpha-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/alpha/#vid=25240",
    "versionId": 25240,
    "matchedVersionName": "Alpha Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-baleno-zeta-plus-cng-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/zeta-plus/#vid=25676",
    "versionId": 25676,
    "matchedVersionName": "Zeta Plus CNG Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-baleno-alpha-amt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/baleno/alpha/#vid=25232",
    "versionId": 25232,
    "matchedVersionName": "Alpha Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-punch-smart-na-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/smart/#vid=23115",
    "versionId": 23115,
    "matchedVersionName": "Smart Petrol 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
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
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "driveModes": true,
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
  "sheet-punch-pure-plus-na-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/pure-plus/#vid=23125",
    "versionId": 23125,
    "matchedVersionName": "Pure Plus Petrol 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "sheet-punch-pure-plus-cng-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/pure-plus/#vid=23131",
    "versionId": 23131,
    "matchedVersionName": "Pure Plus CNG 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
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
  "sheet-punch-adventure-cng-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/adventure/#vid=23133",
    "versionId": 23133,
    "matchedVersionName": "Adventure CNG 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-punch-adventure-cng-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/punch/adventure/#vid=23141",
    "versionId": 23141,
    "matchedVersionName": "Adventure CNG Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-fronx-alpha-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/fronx/alpha/#vid=11559",
    "versionId": 11559,
    "matchedVersionName": "Alpha Petrol 1.0L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-fronx-alpha-turbo-tc": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/fronx/alpha/#vid=13339",
    "versionId": 13339,
    "matchedVersionName": "Alpha Petrol 1.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-magnite-visia-plus-mt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/visia-plus/#vid=18565",
    "versionId": 18565,
    "matchedVersionName": "Visia Plus Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-magnite-n-connecta-cng-amt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/n-connecta/#vid=22417",
    "versionId": 22417,
    "matchedVersionName": "N-Connecta CNG Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-magnite-n-connecta-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/n-connecta/#vid=18585",
    "versionId": 18585,
    "matchedVersionName": "N-Connecta Petrol Manual HRAO",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-magnite-tekna-amt": {
    "sourceUrl": "https://www.carwale.com/nissan-cars/magnite/tekna/#vid=18581",
    "versionId": 18581,
    "matchedVersionName": "Tekna Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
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
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-exter-hx3-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/exter/hx-3/#vid=23660",
    "versionId": 23660,
    "matchedVersionName": "HX 3 Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-exter-hx3-cng-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/exter/hx-3/#vid=23668",
    "versionId": 23668,
    "matchedVersionName": "HX 3 CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-exter-hx6-amt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/exter/hx-6/#vid=23664",
    "versionId": 23664,
    "matchedVersionName": "HX 6 Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-exter-hx6-cng-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/exter/hx-6/#vid=23672",
    "versionId": 23672,
    "matchedVersionName": "HX 6 CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-exter-hx10-amt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/exter/hx-10/#vid=23648",
    "versionId": 23648,
    "matchedVersionName": "HX 10 Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-seltos-htk-o-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk-o/#vid=22815",
    "versionId": 22815,
    "matchedVersionName": "HTK (O) Diesel 1.5L Turbo Manual",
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
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-seltos-htk-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htk/#vid=22859",
    "versionId": 22859,
    "matchedVersionName": "HTK Diesel 1.5L Turbo Automatic (TC)",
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
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-seltos-htx-a-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/kia-cars/seltos/htx-a/#vid=22865",
    "versionId": 22865,
    "matchedVersionName": "HTX (A) Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-sierra-pure-plus-na-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure-plus/#vid=22547",
    "versionId": 22547,
    "matchedVersionName": "Pure Plus Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-sierra-pure-na-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure/#vid=22545",
    "versionId": 22545,
    "matchedVersionName": "Pure Petrol 1.5L Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-sierra-pure-na-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure/#vid=22555",
    "versionId": 22555,
    "matchedVersionName": "Pure Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-sierra-pure-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure/#vid=22553",
    "versionId": 22553,
    "matchedVersionName": "Pure Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-sierra-pure-plus-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure-plus/#vid=22559",
    "versionId": 22559,
    "matchedVersionName": "Pure Plus Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-sierra-pure-plus-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/pure-plus/#vid=22557",
    "versionId": 22557,
    "matchedVersionName": "Pure Plus Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-sierra-accomplished-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/tata-cars/sierra/accomplished/#vid=22725",
    "versionId": 22725,
    "matchedVersionName": "Accomplished  Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-elevate-vx-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/vx/#vid=25944",
    "versionId": 25944,
    "matchedVersionName": "VX Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-elevate-vx-cvt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/vx/#vid=25946",
    "versionId": 25946,
    "matchedVersionName": "VX Petrol Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-elevate-zx-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/elevate/zx/#vid=24240",
    "versionId": 24240,
    "matchedVersionName": "ZX Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-duster-iconic-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/renault-cars/duster/iconic/#vid=23620",
    "versionId": 23620,
    "matchedVersionName": "Iconic Petrol 1.3L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-harrier-smart-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/harrier/smart/#vid=22663",
    "versionId": 22663,
    "matchedVersionName": "Smart Petrol 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "none",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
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
  "sheet-kushaq-signature-tc": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kushaq/signature/#vid=23187",
    "versionId": 23187,
    "matchedVersionName": "Signature  Petrol 1.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-creta-e-na-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/e/#vid=9371",
    "versionId": 9371,
    "matchedVersionName": "E Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-creta-e-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/e/#vid=9377",
    "versionId": 9377,
    "matchedVersionName": "E Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "none",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "none",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-creta-s-o-na-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/s-o/#vid=16005",
    "versionId": 16005,
    "matchedVersionName": "S (O) Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-creta-s-o-na-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/s-o/#vid=9373",
    "versionId": 9373,
    "matchedVersionName": "S (O) Petrol 1.5L CVT Speed Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-creta-s-o-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/s-o/#vid=9379",
    "versionId": 9379,
    "matchedVersionName": "S (O) Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-creta-king-na-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/king-edition/#vid=21815",
    "versionId": 21815,
    "matchedVersionName": "King Edition Petrol 1.5L CVT Speed Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "memory",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-creta-king-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/king-edition/#vid=21821",
    "versionId": 21821,
    "matchedVersionName": "King Edition Petrol 1.5L Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "memory",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-creta-king-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/creta/king-edition/#vid=21819",
    "versionId": 21819,
    "matchedVersionName": "King Edition Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "memory",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-thar-roxx-ax5l-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar-roxx/ax5-l/#vid=17949",
    "versionId": 17949,
    "matchedVersionName": "AX5 L 2WD Diesel 2.2L Turbo Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-bayon-hx3-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/bayon/hx-3/#vid=26170",
    "versionId": 26170,
    "matchedVersionName": "HX 3 Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-bayon-hx5-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/bayon/hx-5/#vid=26162",
    "versionId": 26162,
    "matchedVersionName": "HX 5 Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-bayon-hx5-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/bayon/hx-5/#vid=26160",
    "versionId": 26160,
    "matchedVersionName": "HX 5 Petrol 1.5L Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-bayon-hx8-cvt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/bayon/hx-8/#vid=25808",
    "versionId": 25808,
    "matchedVersionName": "HX 8 Petrol 1.5L Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-grand-vitara-sigma-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/sigma/#vid=20349",
    "versionId": 20349,
    "matchedVersionName": "Sigma 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-grand-vitara-zeta-o-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/zeta-o/#vid=20359",
    "versionId": 20359,
    "matchedVersionName": "Zeta (O) 2WD Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-grand-vitara-zeta-o-tc": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/zeta-o/#vid=20367",
    "versionId": 20367,
    "matchedVersionName": "Zeta (O) 2WD Petrol 1.5L Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-grand-vitara-alpha-o-tc": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/grand-vitara/alpha-o/#vid=20383",
    "versionId": 20383,
    "matchedVersionName": "Alpha (O) 2WD Petrol 1.5L Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-curvv-pure-x-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/curvv/pure-x/#vid=25376",
    "versionId": 25376,
    "matchedVersionName": "Pure X Petrol 1.2L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "driveModes": true,
      "windowSunblinds": true,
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
  "sheet-curvv-pure-x-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/curvv/pure-x/#vid=25378",
    "versionId": 25378,
    "matchedVersionName": "Pure X Petrol 1.2L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "driveModes": true,
      "windowSunblinds": true,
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
  "sheet-curvv-creative-x-plus-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/curvv/creative-x-plus/#vid=25394",
    "versionId": 25394,
    "matchedVersionName": "Creative X Plus Petrol 1.2L Turbo Manual Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-curvv-creative-x-plus-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/curvv/creative-x-plus/#vid=25396",
    "versionId": 25396,
    "matchedVersionName": "Creative X Plus Petrol 1.2L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-curvv-accomplished-x-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/curvv/accomplished-x/#vid=25408",
    "versionId": 25408,
    "matchedVersionName": "Accomplished X Petrol 1.2L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-curvv-accomplished-plus-x-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/tata-cars/curvv/accomplished-plus-x/#vid=25418",
    "versionId": 25418,
    "matchedVersionName": "Accomplished Plus X Petrol 1.2L Turbo Automatic (DCT) Dual Tone Hyperion GDI",
    "rubrics": {
      "infotainment": {
        "screenTier": "12_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-basalt-x-plus-mt": {
    "sourceUrl": "https://www.carwale.com/citroen-cars/basalt/plus/#vid=21973",
    "versionId": 21973,
    "matchedVersionName": "Plus 1.2 Petrol MT",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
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
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-basalt-x-max-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/citroen-cars/basalt/max/#vid=21979",
    "versionId": 21979,
    "matchedVersionName": "Max 1.2 Turbo Petrol MT",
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
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-basalt-x-plus-turbo-tc": {
    "sourceUrl": "https://www.carwale.com/citroen-cars/basalt/plus/#vid=21975",
    "versionId": 21975,
    "matchedVersionName": "Plus 1.2 Petrol MT",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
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
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-basalt-x-max-turbo-tc": {
    "sourceUrl": "https://www.carwale.com/citroen-cars/basalt/max/#vid=21977",
    "versionId": 21977,
    "matchedVersionName": "Max 1.2 Turbo Petrol MT",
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
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-aeris-pure-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/pure/#vid=25686",
    "versionId": 25686,
    "matchedVersionName": "Pure Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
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
  "sheet-aeris-pure-cng-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/pure/#vid=25688",
    "versionId": 25688,
    "matchedVersionName": "Pure CNG Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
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
  "sheet-aeris-creative-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/creative/#vid=25826",
    "versionId": 25826,
    "matchedVersionName": "Creative Petrol Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-aeris-pure-plus-cng-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/aeris/pure-plus/#vid=25824",
    "versionId": 25824,
    "matchedVersionName": "Pure Plus CNG Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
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
  "sheet-amaze-v-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/amaze/v/#vid=18995",
    "versionId": 18995,
    "matchedVersionName": "V Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "rearMiddleHeadrest": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-amaze-vx-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/amaze/vx/#vid=18997",
    "versionId": 18997,
    "matchedVersionName": "VX Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-slavia-signature-mt": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/signature/#vid=25179",
    "versionId": 25179,
    "matchedVersionName": "Signature Petrol 1.0L Turbo Manual",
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
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-slavia-sportline-mt": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/sportline/#vid=25171",
    "versionId": 25171,
    "matchedVersionName": "Sportline Petrol 1.0L Turbo Manual",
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
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-slavia-montecarlo-tc": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/monte-carlo/#vid=25175",
    "versionId": 25175,
    "matchedVersionName": "Monte Carlo Petrol 1.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-slavia-prestige-1-5-dct": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/slavia/prestige/#vid=25169",
    "versionId": 25169,
    "matchedVersionName": "Prestige Petrol 1.5L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "standard_6"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-verna-hx4-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/verna/hx-4/#vid=23512",
    "versionId": 23512,
    "matchedVersionName": "HX 4 Petrol 1.5L Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-city-v-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/city/v/#vid=24096",
    "versionId": 24096,
    "matchedVersionName": "V Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-city-v-cvt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/city/v/#vid=24102",
    "versionId": 24102,
    "matchedVersionName": "V Petrol Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": true,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-city-zx-mt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/city/zx/#vid=24098",
    "versionId": 24098,
    "matchedVersionName": "ZX Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-city-zx-cvt": {
    "sourceUrl": "https://www.carwale.com/honda-cars/city/zx/#vid=24104",
    "versionId": 24104,
    "matchedVersionName": "ZX Petrol Automatic (CVT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": true,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-virtus-highline-mt": {
    "sourceUrl": "https://www.carwale.com/volkswagen-cars/virtus/highline/#vid=17435",
    "versionId": 17435,
    "matchedVersionName": "Highline Petrol 1.0L Turbo Manual",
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
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-virtus-highline-plus-tc": {
    "sourceUrl": "https://www.carwale.com/volkswagen-cars/virtus/highline-plus/#vid=19145",
    "versionId": 19145,
    "matchedVersionName": "Highline Plus Petrol 1.0L Turbo Automatic (TC)",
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
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": true,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": true
    }
  },
  "sheet-3xo-revx-m-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/revx-m/#vid=21200",
    "versionId": 21200,
    "matchedVersionName": "REVX M Petrol 1.2L Turbo Manual Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "10_nav",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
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
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-3xo-revx-a-turbo-cng-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/revx-a/#vid=25964",
    "versionId": 25964,
    "matchedVersionName": "REVX A CNG 1.2L Turbo Manual Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "bi_led_quad",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-3xo-ax7-turbo-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax7/#vid=17151",
    "versionId": 17151,
    "matchedVersionName": "AX7 Petrol 1.2L Turbo Automatic (TC) Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-3xo-ax7-diesel-amt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax7/#vid=17167",
    "versionId": 17167,
    "matchedVersionName": "AX7 Diesel 1.5L Turbo Automatic (AMT) Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-3xo-ax7l-turbo-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/xuv-3xo/ax7l/#vid=17149",
    "versionId": 17149,
    "matchedVersionName": "AX7L Petrol 1.2L Turbo Automatic (TC) Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "10_nav",
        "audio": "branded_8_sub"
      },
      "wheels": {
        "sizeInches": 17,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "l2_cam_or_no_stopgo"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "epb_autohold",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": false,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": true,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-venue-hx2-na-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-2/#vid=22371",
    "versionId": 22371,
    "matchedVersionName": "HX 2 Petrol 1.2L 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "none_kit"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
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
      "typeCWirelessCharger": "partial",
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
  "sheet-venue-hx5-na-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-5/#vid=22375",
    "versionId": 22375,
    "matchedVersionName": "HX 5 Petrol 1.2L 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-venue-hx5-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-5/#vid=22507",
    "versionId": 22507,
    "matchedVersionName": "HX 5 Petrol 1.0L Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-venue-hx5-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/hyundai-cars/venue/hx-5/#vid=22459",
    "versionId": 22459,
    "matchedVersionName": "HX 5 Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_proj",
        "drls": "led",
        "taillights": "connected_led"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": false,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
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
  "sheet-kylaq-signature-plus-mt": {
    "sourceUrl": "https://www.carwale.com/skoda-cars/kylaq/signature-plus/#vid=18823",
    "versionId": 18823,
    "matchedVersionName": "Signature Plus Petrol Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": true,
      "autoDimmingIrvm": true,
      "rainSensingWiper": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-brezza-zxi-turbo-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/brezza/zxi/#vid=24832",
    "versionId": 24832,
    "matchedVersionName": "Zxi Petrol 1.0L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "none_kit"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": true,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "none",
      "blindSpotMonitor": true,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-nexon-smart-plus-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/smart-plus/#vid=19543",
    "versionId": 19543,
    "matchedVersionName": "Smart Plus Petrol 1.2L Turbo Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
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
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "sheet-nexon-pure-plusps-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/pure-plus-ps/#vid=24148",
    "versionId": 24148,
    "matchedVersionName": "Pure Plus (PS) Petrol 1.2L Turbo Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "sheet-nexon-creative-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative/#vid=19589",
    "versionId": 19589,
    "matchedVersionName": "Creative Diesel 1.5L Turbo 6 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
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
      "dashcam": true,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "sheet-nexon-creative-plusps-camo-mt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative-plus-ps/#vid=19535",
    "versionId": 19535,
    "matchedVersionName": "Creative Plus (PS) Petrol 1.2L Turbo 6 Speed Manual Dual Tone",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": true,
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "sheet-nexon-creative-pluss-diesel-amt": {
    "sourceUrl": "https://www.carwale.com/tata-cars/nexon/creative-plus-s/#vid=19629",
    "versionId": 19629,
    "matchedVersionName": "Creative Plus (S) Diesel 1.5L Turbo Automatic (AMT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "auto",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": false,
      "fogLights": "none",
      "blindSpotMonitor": false,
      "tpms": false
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": true,
      "dashcam": false,
      "typeCWirelessCharger": "none",
      "corneringLights": false,
      "driveModes": true,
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
      "ambientLights": true
    }
  },
  "sheet-sonet-htk-o-na-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/htk-o/#vid=17015",
    "versionId": 17015,
    "matchedVersionName": "HTK (O) Petrol 1.2L 5 Speed Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-sonet-hte-o-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/hte-o/#vid=23582",
    "versionId": 23582,
    "matchedVersionName": "HTE (O) Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "none",
        "laggyPenalty": false,
        "connectivity": "bluetooth",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "led",
        "taillights": "halogen"
      },
      "adas": {
        "tier": "none"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_only",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "none",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-sonet-htx-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/htx/#vid=19471",
    "versionId": 19471,
    "matchedVersionName": "HTX Petrol 1.0L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-sonet-htx-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/htx/#vid=19481",
    "versionId": 19481,
    "matchedVersionName": "HTX Diesel 1.5L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": true,
      "ambientLights": false
    }
  },
  "sheet-sonet-gtx-plus-turbo-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/sonet/gtx-plus/#vid=19473",
    "versionId": 19473,
    "matchedVersionName": "GTX Plus Petrol 1.0L Turbo Automatic (DCT)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wired",
        "cluster": "10_nav",
        "audio": "branded_6_8"
      },
      "wheels": {
        "sizeInches": 16,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "led",
        "taillights": "led"
      },
      "adas": {
        "tier": "l1_basic"
      },
      "electricTailgate": {
        "tier": "manual"
      }
    },
    "mustHave": {
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "360",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": true,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "standard",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": true,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": false,
      "driveModes": true,
      "windowSunblinds": true,
      "ventilatedSeats": true,
      "rearSeatRecline": false,
      "electricSeatMemory": "electric_only",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "all",
      "extendedThighSupport": false,
      "terrainModes": true,
      "airPurifier": true,
      "ambientLights": true
    }
  },
  "sheet-syros-htk-plus-mt": {
    "sourceUrl": "https://www.carwale.com/kia-cars/syros/htk-plus/#vid=23894",
    "versionId": 23894,
    "matchedVersionName": "HTK Plus Petrol 1.0L Turbo Manual",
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
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-syros-htk-plus-dct": {
    "sourceUrl": "https://www.carwale.com/kia-cars/syros/htk-plus/#vid=23898",
    "versionId": 23898,
    "matchedVersionName": "HTK Plus Petrol 1.0L Turbo Automatic (DCT)",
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
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": false,
      "camera360": "reverse_guidance",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "auto",
      "armrest": "front_rear",
      "adjRearHeadrests": false,
      "autoHeadlamps": true,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": false,
      "rearDefogger": false,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "panoramic",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": true,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-rwd-1-5-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25772",
    "versionId": 25772,
    "matchedVersionName": "ZXT 2WD Diesel 1.5L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-lxt-4wd-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/lxt/#vid=25762",
    "versionId": 25762,
    "matchedVersionName": "LXT 4WD Petrol 2.0L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "none",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "partial",
      "corneringLights": false,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": false,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-rwd-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25786",
    "versionId": 25786,
    "matchedVersionName": "ZXT 2WD Petrol 2.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-4wd-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25788",
    "versionId": 25788,
    "matchedVersionName": "ZXT 4WD Petrol 2.0L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-rwd-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25776",
    "versionId": 25776,
    "matchedVersionName": "ZXT 2WD Diesel 2.2L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-4wd-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25792",
    "versionId": 25792,
    "matchedVersionName": "ZXT 4WD Petrol 2.0L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-4wd-diesel-mt": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25780",
    "versionId": 25780,
    "matchedVersionName": "ZXT 4WD Diesel 2.2L Turbo Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-thar-zxt-4wd-diesel-tc": {
    "sourceUrl": "https://www.carwale.com/mahindra-cars/thar/zxt/#vid=25784",
    "versionId": 25784,
    "matchedVersionName": "ZXT 4WD Diesel 2.2L Turbo Automatic (TC)",
    "rubrics": {
      "infotainment": {
        "screenTier": "10_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "7_digital",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 18,
        "rimType": "alloy",
        "spareType": "full_size"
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
      "rearAc": true,
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "front_rear",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": true,
      "allWheelDisc": false,
      "driverSeatHeight": true,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "led",
      "blindSpotMonitor": false,
      "tpms": true
    },
    "feelGood": {
      "panoramicSunroof": "none",
      "paddleShifter": "none",
      "rearMiddleHeadrest": false,
      "autoDimmingIrvm": false,
      "rainSensingWiper": false,
      "dashcam": false,
      "typeCWirelessCharger": "both",
      "corneringLights": true,
      "driveModes": false,
      "windowSunblinds": false,
      "ventilatedSeats": false,
      "rearSeatRecline": false,
      "electricSeatMemory": "none",
      "leatherette": true,
      "dualZoneAc": false,
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-jimny-zeta-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/jimny/zeta/#vid=10707",
    "versionId": 10707,
    "matchedVersionName": "Zeta Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "under_8_basic",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "standard_steel",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "halogen_ref",
        "drls": "none",
        "taillights": "halogen"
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
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": false,
      "autoAc": false,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": false,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-jimny-alpha-mt": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/jimny/alpha/#vid=10711",
    "versionId": 10711,
    "matchedVersionName": "Alpha Petrol Manual",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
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
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  },
  "sheet-jimny-alpha-tc": {
    "sourceUrl": "https://www.carwale.com/maruti-suzuki-cars/jimny/alpha/#vid=10713",
    "versionId": 10713,
    "matchedVersionName": "Alpha Petrol Automatic",
    "rubrics": {
      "infotainment": {
        "screenTier": "8_9_smooth",
        "laggyPenalty": false,
        "connectivity": "wireless",
        "cluster": "analogue",
        "audio": "standard_4"
      },
      "wheels": {
        "sizeInches": 15,
        "rimType": "alloy",
        "spareType": "full_size"
      },
      "lighting": {
        "headlamps": "single_led",
        "drls": "none",
        "taillights": "halogen"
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
      "pushStartKeyless": true,
      "camera360": "reverse_only",
      "epbAutoHold": "none",
      "cruiseControl": true,
      "autoAc": true,
      "autoFoldingOrvm": "electric",
      "armrest": "none",
      "adjRearHeadrests": true,
      "autoHeadlamps": true,
      "splitRearSeats": false,
      "allWheelDisc": false,
      "driverSeatHeight": false,
      "hillAssist": true,
      "telescopicSteering": false,
      "rearWiperWasher": true,
      "rearDefogger": true,
      "fogLights": "front_only",
      "fogLightsType": "halogen",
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
      "oneTouchWindows": "driver",
      "extendedThighSupport": false,
      "terrainModes": false,
      "airPurifier": false,
      "ambientLights": false
    }
  }
};
