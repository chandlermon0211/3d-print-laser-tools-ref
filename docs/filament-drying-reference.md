# Manufacturer-TDS Filament Printing & Active Drying Reference

Starting temperatures compiled from official Technical Data Sheets (checked December 2026). Always verify your specific brand's TDS and keep uncalibrated budget dryers 5 °C below the spool softening point.

Interactive °C/°F lookup with nozzle offsets (brass vs. hardened steel vs. high-flow):  
https://homefabguide.com/tools/filament-temp-dryer-guide/

| Material | TDS Nozzle | TDS Bed | Active Dryer (TDS) | Baseline MVS (0.4 mm Brass) | Chamber / Notes | Source |
|---|---|---|---|---|---|---|
| **PLA / PLA+** | 190–230 °C | 25–60 °C | 55 °C · 6 h *(50 °C on budget dryers)* | 13–15 mm³/s | Open door/lid (< 38 °C) to prevent heat creep | [Polymaker PolyLite PLA TDS](https://polymaker.com/download/) |
| **Silk / Matte PLA** | 190–230 °C | 25–60 °C | 55 °C · 6 h *(50 °C on budget dryers)* | 8–11 mm³/s | Open chamber; slow outer walls for gloss | [Polymaker Panchroma / Silk PLA TDS](https://polymaker.com/download/) |
| **Standard PETG** | 230–240 °C | 70–80 °C | 60 °C · 6 h | 9–12 mm³/s | Use PVA glue release on smooth PEI/glass | [Polymaker PolyLite PETG TDS](https://polymaker.com/download/) |
| **High-Speed PETG (PETG HF)** | 230–260 °C | 65–75 °C *(Glue listed)* | 65 °C · 8 h | 14–17 mm³/s | Store < 20% RH; pre-dry before first print | [Bambu Lab PETG HF TDS V1.0 (PDF)](https://store.bblcdn.com/3a230e260a3a47c2b0db0156e07eef91.pdf) |
| **TPU 95A** | 210–230 °C | 25–60 °C | 70 °C · 8 h *(55–70 °C per spool hub)* | 3.2–4.5 mm³/s | Feed direct from dry box; skip standard AMS | [Polymaker PolyFlex TPU95 TDS](https://polymaker.com/download/) |
| **ABS** | 245–265 °C | 90–100 °C | 70 °C · 6 h | 12–15 mm³/s | Enclosed 45–60 °C + exhaust/carbon filter | [Polymaker PolyLite ABS TDS](https://polymaker.com/download/) |
| **ASA** | 240–260 °C | 75–95 °C | 70 °C · 6 h | 12–15 mm³/s | Enclosed 45–55 °C + ventilation; UV-stable | [Polymaker PolyLite ASA TDS](https://polymaker.com/download/) |
| **Nylon / PA6-CF** | 260–290 °C | 80–100 °C *(Glue listed)* | 80 °C · 8–12 h | 8–11 mm³/s *(0.6 mm Hardened rec.)* | 45–60 °C enclosed + hardened nozzle & gears | [Bambu Lab PA6-CF TDS V3.0 (PDF)](https://store.bblcdn.com/b2abc59ac250492b979a52f1ce3e61b3.pdf) |
