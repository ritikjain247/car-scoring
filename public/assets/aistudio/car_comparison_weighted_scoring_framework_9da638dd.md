# Car Comparison & Weighted Scoring Framework

## 1. Objective & Target Segments
**Objective:** Build an objective, formula-driven car comparison spreadsheet that evaluates vehicles across mechanical fundamentals, daily usability, and luxury features—preventing "feature-bloat" from overpowering core driving, safety, and reliability metrics. The system is designed to scale easily as new variants and 2026–27 models are added without requiring manual rebalancing of the entire sheet.

**Target Segments (India Market):**
* **Micro SUVs** *(e.g., Punch, Punch EV)*
* **Sub-Compact SUVs** *(e.g., Nexon, Nexon EV, 3XO, 3XO EV, Syros EV, Brezza, Venue, Sonet, Magnite, Kylaq)*
* **Mid-Compact SUVs** *(e.g., Elevate, Seltos, Grand Vitara, Victoris, Sierra, Duster, Thar Roxx, Harrier, Kushaq)*
* **EVs** *(Evaluated alongside ICE/Hybrids across segments)*
* **7-Seaters** *(e.g., Innova Hycross, XUV 7XO)*
* **Sedans** *(Supported by the same cross-segment framework)*

---

## 2. Scoring Categories & Top-Level Weights
The model transitions from a rigid 1,000-point raw sum to a **normalized percentage-based weighting system**. Each pillar is independently scored on a `0–100%` scale, then combined using top-level weights:

* **Core (Mechanicals + Transmission):** **`70%`** *(recommended for cross-segment comparisons; `65%` is an alternative if comparing variants of the same car)*
* **Must Have (Daily Essentials & Safety Useful):** **`20%`** *(or `25%` in a 65:25:10 split)*
* **Feel Good (Good to Have & Luxe):** **`10%`**

---

## 3. Sub-Categories & Assigned Internal Weights

### A. Core (`70%` of Total Score)
*Internal weights use a relative `15–90` scale (normalized to 100% by dividing the section's raw sum by its total possible points).*
* **Key Parameters:** Engine Performance, Transmission *(moved here from Must Have)*, Reliability, Ride Comfort (`75`), Handling & High-Speed Stability (`60`), Fuel Efficiency (Real World), Safety, and Ground Clearance.

### B. Must Have (`20%` of Total Score — Internal Sum: `300`, divide by `30` for `%`)
| Sub-Group | Feature | Internal Weight | Notes / Sub-Tiers |
| :--- | :--- | :---: | :--- |
| **Must Have** | Infotainment w/ Wireless Connectivity | **25** | Scored via 10-pt additive rubric |
| **Must Have** | Rear AC | **18** | Positive points (replaces old negative penalty) |
| **Must Have** | Push Start/Stop + Keyless Entry | **18** | Positive points (replaces old negative penalty) |
| **Important** | 360° Camera | **30** | Reverse + Guidance: `15` \| Reverse Only: `5` |
| **Important** | Electronic Parking Brake + Auto Hold | **16** | |
| **Important** | Alloy Wheels | **15** | Scored via 10-pt Wheels rubric |
| **Important** | Cruise Control | **15** | Baseline cruise control (ACC is under ADAS) |
| **Important** | Auto AC | **15** | |
| **Important** | Auto Folding ORVM | **12** | Electric Folding: `10` |
| **Important** | Armrest (Front & Rear) | **12** | Front Only: `8` |
| **Important** | Adjustable Rear Headrests | **10** | |
| **Important** | Auto Headlamps | **8** | |
| **Important** | Split-Folding Rear Seats | **6** | |
| **Safety Useful** | LED/Projector Headlamps & DRLs | **15** | Scored via 10-pt Lighting rubric |
| **Safety Useful** | All-Wheel Disc Brakes | **14** | |
| **Safety Useful** | Driver Seat Height Adjustment | **12** | |
| **Safety Useful** | Hill Start / Descent Assist | **10** | |
| **Safety Useful** | Telescopic Steering | **10** | |
| **Safety Useful** | Rear Wiper & Washer | **10** | |
| **Safety Useful** | Rear Defogger | **8** | |
| **Safety Useful** | Fog Lights (LED/Halogen, F&R) | **8** | |
| **Safety Useful** | Blind Spot Monitor | **7** | |
| **Safety Useful** | TPMS | **6** | |

### C. Feel Good (`10%` of Total Score — Internal Sum: `200`, divide by `20` for `%`)
*(Note: Separate Adaptive Cruise Control (`8`) was removed to avoid double-counting with ADAS, with points redistributed to ADAS, Electric Seat Memory, and Electric Tailgate.)*

| Sub-Group | Feature | Internal Weight | Notes / Sub-Tiers |
| :--- | :--- | :---: | :--- |
| **Good to Have** | Panoramic Sunroof | **30** | Standard Sunroof: `15` |
| **Good to Have** | Paddle Shifter + Manual Override | **8** | Manual Override or Paddle Only: `5` |
| **Good to Have** | Rear Middle Headrests | **8** | |
| **Good to Have** | Auto-Dimming IRVM | **7** | |
| **Good to Have** | Rain-Sensing Wiper | **6** | |
| **Good to Have** | Dashcam | **6** | |
| **Good to Have** | Front & Rear Type-C + Wireless Charger | **6** | |
| **Good to Have** | Cornering Lights | **5** | |
| **Good to Have** | Drive Modes | **5** | |
| **Good to Have** | Window Sunblinds | **5** | |
| **Luxe** | Ventilated Seats | **25** | |
| **Luxe** | ADAS (Unified w/ ACC) | **22** | Scored via 10-pt ADAS rubric |
| **Luxe** | Rear Seat Recline | **10** | |
| **Luxe** | Electric Seat Adj. w/ Memory | **10** | |
| **Luxe** | Leatherette Upholstery | **8** | |
| **Luxe** | Electric Tailgate | **8** | Scored via 10-pt Tailgate rubric |
| **Luxe** | Hydraulic Bonnet | **5** | *(Optional: can trim to `2–3`)* |
| **Luxe** | Dual-Zone Auto AC | **5** | |
| **Luxe** | All Window One-Touch Up/Down | **5** | |
| **Luxe** | Extended Thigh Support | **5** | |
| **Luxe** | Terrain Modes | **4** | |
| **Luxe** | Air Purifier | **4** | |
| **Luxe** | Ambient Lights | **3** | |

---

## 4. Standardized Scoring Rubrics (0–10 Scale)

### 1. Fuel Efficiency (Real World — Formula-Driven)
Avoids ARAI claimed figures; uses Powertrain, Power, Brand, and Transmission.
* **EVs (Fixed, skip modifiers):** `≥42 kWh` = **`10.0`** | `<42 kWh` = **`9.0`** *(extracted from trailing number in car name)*
* **ICE / Hybrid / CNG Base:**
  * Strong Hybrid / CNG: **`8.0`**
  * Diesel: **`7.5`**
  * NA Petrol (`≤110 bhp`): **`5.5`**
  * NA Petrol (`>110 bhp`) or Small Turbo (`≤125 bhp`): **`5.0`**
  * Performance Turbo (`126–165 bhp`): **`4.5`**
  * Large Turbo (`>165 bhp`): **`3.5`**
* **Modifiers (Non-EVs only):**
  * *Brand:* Suzuki / Maruti / Toyota (`+0.50`) | Honda / Hyundai / Kia (`0.00`) | Skoda / VW / Renault / Nissan (`-0.25`) | Tata / Mahindra (`-0.50`)
  * *Transmission:* MT / AMT (`+0.25`) | CVT / e-CVT / DCT (`0.00`) | TC (`-0.50`)
* **Guardrails:** Non-EVs capped at **`8.5`**, floored at **`3.0`**.

**Google Sheets Formula (Row 8, drag down to Row 38):**
```excel
=IF(LOWER(TRIM(K8))="ev", IF(IFERROR(VALUE(REGEXEXTRACT(TRIM(A8), "[0-9.]+$")), 0)>=42, 10, 9), ROUND(MIN(8.5, MAX(3, IFS(REGEXMATCH(LOWER(K8), "hybrid|cng"), 8, REGEXMATCH(LOWER(K8), "diesel"), 7.5, AND(REGEXMATCH(LOWER(K8), "\bna\b"), C8<=110), 5.5, C8<=125, 5, C8<=165, 4.5, TRUE, 3.5) + SWITCH(LOWER(TRIM(B8)), "suzuki", 0.5, "maruti", 0.5, "maruti suzuki", 0.5, "toyota", 0.5, "skoda", -0.25, "vw", -0.25, "volkswagen", -0.25, "renault", -0.25, "nissan", -0.25, "tata", -0.5, "mahindra", -0.5, 0) + SWITCH(LOWER(TRIM(L8)), "mt", 0.25, "amt", 0.25, "tc", -0.5, 0))), 2))
```

### 2. Infotainment System (Additive, Max = 10.0)
* **Main Screen & UI (`3.5`):** 12"+ smooth (`3.5`) | 10"+ smooth (`3.0`) | 8–9" smooth (`2.5`) | <8" basic (`1.5`) | None (`0.0`) | *Laggy/dated UI penalty: `-1.0`*
* **Connectivity (`2.0`):** Wireless AA & CarPlay (`2.0`) | Wired only (`0.75`) | Bluetooth only (`0.0`)
* **Instrument Cluster (`2.0`):** 10"+ Full Digital w/ nav (`2.0`) | 7" Full Digital/TFT (`1.5`) | Semi-digital/4" MID (`0.75`) | Basic analogue (`0.25`)
* **Audio System (`2.5`):** Branded 8+ spk + Sub/Atmos (`2.5`) | Branded 6–8 spk or strong 8-spk stock (`2.0`) | Standard 6 spk (`1.25`) | Standard 4 spk (`0.75`)

### 3. Wheels (Base + Modifiers, Max = 10.0, Floor = 1.0)
* **Base Size:** 18"+ (`10.0`) | 17" (`8.0`) | 16" (`6.0`) | 15" (`4.5`)
* **Rim Modifier:** Alloy (`0`) | Styled Steel (`-2.0`) | Standard Steel (`-3.0`)
* **Spare Wheel Modifier:** Full-size (`0`) | Space saver (`-0.5`) | No spare / Puncture kit (`-1.0`)

### 4. Lighting — Headlamps, DRLs & Taillights (Additive, Max = 10.0)
* **Headlamps (`7.5`):** Bi-LED / Dual/Quad-pod LED Projector (`7.5`) | Single-beam LED Projector / Multi-reflector LED (`6.0`) | Halogen Projector (`4.0`) | Simple Halogen Reflector (`2.0`)
* **DRLs (`1.0`):** LED DRLs (`1.0`) | Halogen / None (`0.0`)
* **Taillights (`1.5`):** Connected LED (`1.5`) | Non-connected LED (`1.0`) | Halogen (`0.0`)

### 5. ADAS (Unified w/ Adaptive Cruise Control, Max = 10.0)
* **`10`:** Level 2 (Radar + Camera) w/ ACC Stop & Go + Lane Keep + AEB
* **`8`:** Level 2 (Camera-only) OR Radar + Camera without Stop & Go
* **`5`:** Level 1 / Basic ADAS (AEB / FCW / LDW only, no ACC)
* **`0`:** None

### 6. Electric Tailgate (Max = 10.0)
* **`10`:** Motorized Powered Tailgate w/ Gesture Control *(e.g., Victoris ZXI O / ZXI+O, Sierra Accomplished+)*
* **`8`:** Button-Based Motorized Powered Tailgate *(e.g., Duster Adventure DCT)*
* **`0`:** Manual or Electric Release Latch / Remote Pop only *(boot must still be lifted/closed by hand)*

---

## 5. Total Score & VFM Calculation

### Total Score Formula
Instead of summing raw points and dividing by `100`, each category's percentage score (`0–100`) is multiplied by its pillar weight:
```excel
=(Core_Pct * 0.70) + (MustHave_Pct * 0.20) + (FeelGood_Pct * 0.10)
```
* **Effective Weight Helper (`/1000`):** To view any parameter's true apples-to-apples weight across the entire sheet:
  ```excel
  =ROUND((Item_Weight / Section_Weight_Sum) * Category_Points, 1)
  ```
  *(Use `700` for Core, `200` for Must Have, and `100` for Feel Good.)*

### VFM (Value for Money) Score
* **Current Status:** We have finalized the **Total Score (out of 100)** foundation that feeds into the VFM calculation, though we have not yet refactored the exact VFM formula itself in this session.
* **Standard Approach:** VFM is calculated by indexing a variant's **Total Score** against its **On-Road Price** (e.g., `Total Score / Price in Lakhs`, or a normalized Score-to-Price ratio) so lower-priced variants with strong Core and Must-Have scores surface as top value picks.