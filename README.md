# 📡 Torenradio — Echte Live ATC Stemmen & Vliegverkeer per Vliegveld

**Torenradio** is een strakke, modulaire webapplicatie (ontworpen in de herkenbare *Treinen*-stijl met vaste zijbalk en vierkante blokken) voor het live beluisteren, volgen en opnemen van **100% echte menselijke stemmen en handelingen tussen de verkeerstoren en de cockpit**.

👉 **Live App (GitHub Pages):** [https://petervroon-tech.github.io/torenradio/](https://petervroon-tech.github.io/torenradio/)  
👉 **Broncode:** [https://github.com/petervroon-tech/torenradio](https://github.com/petervroon-tech/torenradio)

---

## 🎯 Randvoorwaarden & Kernfuncties

1. **100% Echte Stemmen (0% Computerstemmen, geen bandjes):**
   - Rechtstreeks verbonden met actuele LiveATC Icecast-streams (`d.liveatc.net`) met `?nocache=${Date.now()}`.
   - Geen synthetische spraak (`speechSynthesis`) en geen statische audiofragmenten.
2. **Alleen op Vliegveldniveau — 5 Vierkante Sectorblokken:**
   - Kies een vliegveld (**Schiphol EHAM**, **Rotterdam EHRD**, **Eindhoven EHEH**, **Maastricht EHBK**, **Groningen Eelde EHGG**, **Lelystad EHLE**, **Teuge EHTE**).
   - Filter direct per windrichting en luchtruimlaag via de 5 vierkante blokken: **⬆️ NOORD**, **➡️ OOST**, **⬇️ ZUID**, **⬅️ WEST**, **✈️ OVERVLIEGEND**.
3. **Directe Vliegtuigherkenning bij Stemactiviteit:**
   - Live VU-meter & squelch-detectie herkent wanneer verkeerstoren of cockpit spreekt (`🎙️ STEM ACTIEF`).
   - Toont direct welk toestel in die sector actief is: **callsign, vluchtnummer, registratie, maatschappij, toesteltype, route, hoogte, snelheid, koers en actuele handeling** (*Eindnadering / Landing*, *Opstijgen / Klim*, *Grond / Taxiën*, *Overvliegend*).
4. **Opnemen in WAV én MP3:**
   - Ingebouwde dual-encoder: neem elk gesprek direct op als ongecomprimeerd **`.wav`** (PCM) of **`.mp3`** (128 kbps via `lame.min.js`).
   - Opnames worden direct gedownload en bewaard in het tabblad **Opnames**.
5. **Strakke Treinen-stijl Interface & Satellietkaart:**
   - Vaste linker zijbalk met gele versieknop (`🔄`), donkere glassmorphism en vierkante blokken.
   - Live satellietkaart (PDOK 25cm Luchtfoto NL & Esri World Imagery).
