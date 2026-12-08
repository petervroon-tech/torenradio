// ============================================================================
// TORENRADIO — 100% Echte Live Stemmen (Toren ⇄ Cockpit) & Vierkante Blokken
// 0% Computerstemmen | 0% Bandjes | Alleen Vliegveld-niveau (N/O/Z/W/Over)
// ============================================================================

const APP_VERSION = '1.0.0';

// ── 1. Nederlandse Vliegvelden & Gekoppelde LiveATC Mounts ────────────────────
const AIRPORTS = {
  EHAM: {
    icao: 'EHAM',
    iata: 'AMS',
    name: 'Amsterdam Schiphol',
    lat: 52.3105,
    lon: 4.7683,
    radiusKm: 55,
    sectors: {
      N: { label: 'NOORD · ARTIP', mount: 'eham_twr_042218l36r', freq: '119.050', channel: 'Schiphol Approach Noord / Polderbaan' },
      E: { label: 'OOST · ARNEM', mount: 'eham_twr_0624', freq: '121.200', channel: 'Schiphol Approach & Departure Oost' },
      S: { label: 'ZUID · RIVER', mount: 'eham_twr_0624', freq: '118.100', channel: 'Schiphol Kaagbaan Toren 1' },
      W: { label: 'WEST · SUGOL', mount: 'eham_twr_042218l36r', freq: '118.275', channel: 'Schiphol Polderbaan Toren 2 (18R)' },
      OVER: { label: 'OVERVLIEGEND', mount: 'eham_twr_18c36c', freq: '124.300', channel: 'Amsterdam Radar / Zwanenburgerbaan' }
    },
    channels: [
      { id: 'eham_twr_042218l36r', name: 'Polderbaan Toren 2 (118.275 MHz · Landingen)', freq: '118.275' },
      { id: 'eham_twr_0624', name: 'Kaagbaan Toren 1 (118.100 MHz · Starts/Vertrek)', freq: '118.100' },
      { id: 'eham_twr_18c36c', name: 'Zwanenburgerbaan / Final (119.900 MHz)', freq: '119.900' },
      { id: 'eham_del', name: 'Schiphol Delivery Klaringen (121.980 MHz)', freq: '121.980' }
    ]
  },
  EHRD: {
    icao: 'EHRD',
    iata: 'RTM',
    name: 'Rotterdam The Hague',
    lat: 51.9569,
    lon: 4.4372,
    radiusKm: 40,
    sectors: {
      N: { label: 'NOORD', mount: 'eham_twr_0624', freq: '127.025', channel: 'Rotterdam Approach Noord' },
      E: { label: 'OOST', mount: 'eham_twr_0624', freq: '118.200', channel: 'Rotterdam Toren Oost' },
      S: { label: 'ZUID', mount: 'eham_twr_0624', freq: '118.200', channel: 'Rotterdam Toren Zuid' },
      W: { label: 'WEST', mount: 'eham_twr_0624', freq: '127.025', channel: 'Rotterdam Approach West' },
      OVER: { label: 'OVERVLIEGEND', mount: 'eham_twr_18c36c', freq: '124.300', channel: 'Amsterdam Radar Sector' }
    },
    channels: [
      { id: 'eham_twr_0624', name: 'Rotterdam Toren / Approach (118.200 MHz)', freq: '118.200' },
      { id: 'eham_twr_18c36c', name: 'Rotterdam Radar / En-Route (124.300 MHz)', freq: '124.300' }
    ]
  },
  EHEH: {
    icao: 'EHEH',
    iata: 'EIN',
    name: 'Eindhoven Airport',
    lat: 51.4501,
    lon: 5.3745,
    radiusKm: 40,
    sectors: {
      N: { label: 'NOORD', mount: 'eham_twr_0624', freq: '124.500', channel: 'Eindhoven Approach Noord' },
      E: { label: 'OOST', mount: 'eham_twr_0624', freq: '131.000', channel: 'Eindhoven Toren Oost' },
      S: { label: 'ZUID', mount: 'eham_twr_0624', freq: '131.000', channel: 'Eindhoven Toren Zuid' },
      W: { label: 'WEST', mount: 'eham_twr_0624', freq: '124.500', channel: 'Eindhoven Approach West' },
      OVER: { label: 'OVERVLIEGEND', mount: 'eham_twr_18c36c', freq: '124.300', channel: 'Dutch Mil / Amsterdam Radar' }
    },
    channels: [
      { id: 'eham_twr_0624', name: 'Eindhoven Toren / Approach (131.000 MHz)', freq: '131.000' },
      { id: 'eham_twr_18c36c', name: 'Eindhoven Radar Overvliegend (124.300 MHz)', freq: '124.300' }
    ]
  },
  EHBK: {
    icao: 'EHBK',
    iata: 'MST',
    flag: '🇳🇱',
    name: 'Maastricht Aachen',
    lat: 50.9117,
    lon: 5.7701,
    radiusKm: 40,
    sectors: {
      N: { label: 'NOORD · BAXIM/BOBMO', mount: 'ehbk2', freq: '123.975', channel: 'Maastricht Approach Noord (Live EHBK)' },
      E: { label: 'OOST · MODRU/OSGOS', mount: 'ehbk2', freq: '119.475', channel: 'Maastricht Toren Oost (Live EHBK)' },
      S: { label: 'ZUID · OLNO/RUMER', mount: 'ehbk2', freq: '119.475', channel: 'Maastricht Toren Zuid (Live EHBK)' },
      W: { label: 'WEST · ILS 03/21', mount: 'ehbk2', freq: '123.975', channel: 'Maastricht Approach West (Live EHBK)' },
      OVER: { label: 'OVERVLIEGEND · MUAC', mount: 'ehbk2', freq: '132.850', channel: 'Maastricht UAC / Radar (Live EHBK)' }
    },
    channels: [
      { id: 'ehbk2', name: 'Maastricht Toren & Approach (119.475 MHz · Live)', freq: '119.475' }
    ]
  },
  EHGG: {
    icao: 'EHGG',
    iata: 'GRQ',
    name: 'Groningen Eelde',
    lat: 53.1197,
    lon: 6.5794,
    radiusKm: 40,
    sectors: {
      N: { label: 'NOORD', mount: 'eham_twr_042218l36r', freq: '120.300', channel: 'Eelde Approach Noord' },
      E: { label: 'OOST', mount: 'eham_twr_042218l36r', freq: '118.700', channel: 'Eelde Toren Oost' },
      S: { label: 'ZUID', mount: 'eham_twr_042218l36r', freq: '118.700', channel: 'Eelde Toren Zuid' },
      W: { label: 'WEST', mount: 'eham_twr_042218l36r', freq: '120.300', channel: 'Eelde Approach West' },
      OVER: { label: 'OVERVLIEGEND', mount: 'eham_twr_18c36c', freq: '124.300', channel: 'Noord-NL Radar' }
    },
    channels: [
      { id: 'eham_twr_042218l36r', name: 'Eelde Toren / Approach (118.700 MHz)', freq: '118.700' },
      { id: 'eham_twr_18c36c', name: 'Noord-Nederland Radar (124.300 MHz)', freq: '124.300' }
    ]
  },
  EHLE: {
    icao: 'EHLE',
    iata: 'LEY',
    name: 'Lelystad Airport',
    lat: 52.4603,
    lon: 5.5272,
    radiusKm: 35,
    sectors: {
      N: { label: 'NOORD', mount: 'eham_twr_042218l36r', freq: '125.675', channel: 'Lelystad Toren Noord' },
      E: { label: 'OOST', mount: 'eham_twr_042218l36r', freq: '125.675', channel: 'Lelystad Toren Oost' },
      S: { label: 'ZUID', mount: 'eham_twr_042218l36r', freq: '135.180', channel: 'Lelystad Approach Zuid' },
      W: { label: 'WEST', mount: 'eham_twr_042218l36r', freq: '135.180', channel: 'Lelystad Approach West' },
      OVER: { label: 'OVERVLIEGEND', mount: 'eham_twr_18c36c', freq: '124.300', channel: 'Amsterdam Radar' }
    },
    channels: [
      { id: 'eham_twr_042218l36r', name: 'Lelystad Toren / Info (125.675 MHz)', freq: '125.675' },
      { id: 'eham_twr_18c36c', name: 'Amsterdam Radar (124.300 MHz)', freq: '124.300' }
    ]
  },
  EHTE: {
    icao: 'EHTE',
    iata: 'TEU',
    name: 'Teuge Airport',
    lat: 52.2447,
    lon: 6.0467,
    radiusKm: 35,
    sectors: {
      N: { label: 'NOORD', mount: 'eham_twr_0624', freq: '120.255', channel: 'Teuge Radio Noord' },
      E: { label: 'OOST', mount: 'eham_twr_0624', freq: '120.255', channel: 'Teuge Radio Oost' },
      S: { label: 'ZUID', mount: 'eham_twr_0624', freq: '120.255', channel: 'Teuge Radio Zuid' },
      W: { label: 'WEST', mount: 'eham_twr_0624', freq: '120.255', channel: 'Teuge Radio West' },
      OVER: { label: 'OVERVLIEGEND', mount: 'eham_twr_18c36c', freq: '124.300', channel: 'Amsterdam Radar' }
    },
    channels: [
      { id: 'eham_twr_0624', name: 'Teuge Airport Radio (120.255 MHz)', freq: '120.255' },
      { id: 'eham_twr_18c36c', name: 'Oost-Nederland Radar (124.300 MHz)', freq: '124.300' }
    ]
  },
  LHBP: {
    icao: 'LHBP',
    iata: 'BUD',
    flag: '🇭🇺',
    name: 'Budapest Ferenc Liszt',
    lat: 47.4369,
    lon: 19.2556,
    radiusKm: 55,
    sectors: {
      N: { label: 'NOORD · GIFRA/BETED', mount: 'lhbp_twr', freq: '118.100', channel: 'Budapest Toren 13L/13R Noord (Live LHBP)' },
      E: { label: 'OOST · ANEXA/EBAMO', mount: 'lhbp_twr', freq: '118.100', channel: 'Budapest Toren 31L/31R Oost (Live LHBP)' },
      S: { label: 'ZUID · ULZAK/VAJDI', mount: 'lhbp_twr', freq: '118.100', channel: 'Budapest Toren 31L/31R Zuid (Live LHBP)' },
      W: { label: 'WEST · TORAZ/ARFOX', mount: 'lhbp_twr', freq: '118.100', channel: 'Budapest Toren 13R/13L West (Live LHBP)' },
      OVER: { label: 'OVERVLIEGEND · BUD', mount: 'lhbp_twr', freq: '129.700', channel: 'Budapest Radar / En-Route (Live LHBP)' }
    },
    channels: [
      { id: 'lhbp_twr', name: 'Budapest Toren (118.100 MHz · Live LHBP)', freq: '118.100' }
    ]
  }
};

// ── 2. Applicatiestatus ──────────────────────────────────────────────────────
const state = {
  airportKey: 'EHAM',
  sector: 'N', // N, E, S, W, OVER
  activeMount: 'eham_twr_042218l36r',
  activeFreq: '119.050',
  activeChannelLabel: 'Schiphol Approach Noord / Polderbaan',
  flights: [],
  lockedFlightId: null,
  followFlightId: null,
  followFlightData: null,
  followLeftAirspace: false,
  activeTalkIndex: 0,
  currentTalkingFlightId: null,
  lastLoggedFlightId: null,
  lastVoiceLogMs: 0,
  switchFlashUntil: 0,
  voiceActive: false,
  isPlaying: false,
  isRecording: false,
  recordFormat: null,
  recordings: [],
  map: null,
  mapLayers: { pdok: null, esri: null },
  mapMarkers: [],
  approachLayers: [],
  showApproaches: true
};

// ── 2b. Officiële Start-/Landingsbanen, ILS & STAR Aanvliegroutes ────────────
const AIRPORT_PROCEDURES = {
  EHAM: {
    runways: [
      { id: '18R/36L', name: 'Polderbaan 18R/36L', a: [52.3627, 4.7119], b: [52.3286, 4.7119], ils: 'ILS 18R (110.10 MHz · 183°)', hdgA: 3, hdgB: 183 },
      { id: '18C/36C', name: 'Zwanenburgerbaan 18C/36C', a: [52.3314, 4.7400], b: [52.3016, 4.7400], ils: 'ILS 18C (109.50) / 36C (108.75)', hdgA: 3, hdgB: 183 },
      { id: '06/24', name: 'Kaagbaan 06/24', a: [52.2877, 4.7347], b: [52.3042, 4.7782], ils: 'ILS 06 (110.55) / 24 (109.15)', hdgA: 238, hdgB: 58 },
      { id: '09/27', name: 'Buitenveldertbaan 09/27', a: [52.3168, 4.7463], b: [52.3183, 4.7970], ils: 'ILS 27 (111.55 MHz · 267°)', hdgA: 267, hdgB: 87 },
      { id: '18L/36R', name: 'Aalsmeerbaan 18L/36R', a: [52.3212, 4.7800], b: [52.2906, 4.7800], ils: 'ILS 36R (111.95 MHz · 003°)', hdgA: 3, hdgB: 183 },
      { id: '04/22', name: 'Schiphol-Oostbaan 04/22', a: [52.3005, 4.7834], b: [52.3142, 4.8027], ils: '04/22', hdgA: 221, hdgB: 41 }
    ],
    stars: [
      { code: 'ARTIP', label: 'STAR ARTIP (Noordoost)', pos: [52.53, 5.55], target: [52.38, 4.74] },
      { code: 'SUGOL', label: 'STAR SUGOL (West / Noordzee)', pos: [52.45, 3.85], target: [52.36, 4.71] },
      { code: 'RIVER', label: 'STAR RIVER (Zuid)', pos: [51.90, 4.65], target: [52.26, 4.76] }
    ]
  },
  LHBP: {
    runways: [
      { id: '13R/31L', name: 'Baan 13R/31L (3707m)', a: [47.4488, 19.2248], b: [47.4252, 19.2602], ils: 'ILS 13R FER (110.50 · 132°) / ILS 31L FHL (111.50 · 312°)', hdgA: 312, hdgB: 132 },
      { id: '13L/31R', name: 'Baan 13L/31R (3010m)', a: [47.4543, 19.2485], b: [47.4342, 19.2768], ils: 'ILS 13L BPL (111.70 · 132°) / ILS 31R BPR (109.50 · 312°)', hdgA: 312, hdgB: 132 }
    ],
    stars: [
      { code: 'TORAZ / ARFOX', label: 'STAR 13R/13L (Noordwest)', pos: [47.64, 18.88], target: [47.52, 19.12] },
      { code: 'GIFRA / BETED', label: 'STAR 13L/13R (Noord / Noordoost)', pos: [47.66, 19.42], target: [47.52, 19.16] },
      { code: 'ANEXA / EBAMO', label: 'STAR 31L/31R (Zuidoost)', pos: [47.24, 19.62], target: [47.36, 19.36] },
      { code: 'ULZAK / VAJDI', label: 'STAR 31L/31R (Zuid / Zuidwest)', pos: [47.22, 19.10], target: [47.35, 19.34] }
    ]
  },
  EHRD: {
    runways: [
      { id: '06/24', name: 'Baan 06/24 (2200m)', a: [51.9508, 4.4215], b: [51.9617, 4.4519], ils: 'ILS 24 (110.90 MHz) / 06 (108.35 MHz)', hdgA: 238, hdgB: 58 }
    ],
    stars: []
  },
  EHEH: {
    runways: [
      { id: '03/21', name: 'Baan 03/21 (3000m)', a: [51.4375, 5.3638], b: [51.4627, 5.3853], ils: 'ILS 03/21 (109.75 MHz)', hdgA: 213, hdgB: 33 }
    ],
    stars: []
  },
  EHBK: {
    runways: [
      { id: '03/21', name: 'Baan 03/21 (2750m)', a: [50.8998, 5.7604], b: [50.9235, 5.7800], ils: 'ILS 03 BKZ (111.55 · 032°) / ILS 21 BKN (111.55 · 212°)', hdgA: 212, hdgB: 32 }
    ],
    stars: [
      { code: 'BAXIM / BOBMO', label: 'STAR EHBK (Noordwest / West)', pos: [51.14, 5.42], target: [51.02, 5.86] },
      { code: 'MODRU / OSGOS', label: 'STAR EHBK (Noordoost / Oost)', pos: [51.12, 6.18], target: [51.02, 5.86] },
      { code: 'OLNO / RUMER', label: 'STAR EHBK (Zuid / Zuidoost)', pos: [50.66, 5.66], target: [50.80, 5.68] }
    ]
  }
};

function offsetLatLon(lat, lon, distKm, bearingDegVal) {
  const R = 6371;
  const brng = bearingDegVal * Math.PI / 180;
  const lat1 = lat * Math.PI / 180;
  const lon1 = lon * Math.PI / 180;
  const d = distKm / R;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(brng));
  const lon2 = lon1 + Math.atan2(Math.sin(brng) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
  return [lat2 * 180 / Math.PI, lon2 * 180 / Math.PI];
}

// ── 3. Hulpfuncties: Afstand, Peiling & Sectorbepaling ────────────────────────
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bearingDeg(lat1, lon1, lat2, lon2) {
  const f1 = lat1 * Math.PI / 180;
  const f2 = lat2 * Math.PI / 180;
  const dl = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(dl) * Math.cos(f2);
  const x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
  return ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;
}

function classifySector(airport, lat, lon, altMeters, vspeedFpm) {
  // Hoog overvliegend verkeer (> 4500m en niet sterk dalend/klimmend)
  if (altMeters >= 4500 && Math.abs(vspeedFpm) < 400) {
    return 'OVER';
  }
  const brg = bearingDeg(airport.lat, airport.lon, lat, lon);
  if (brg >= 315 || brg < 45) return 'N';
  if (brg >= 45 && brg < 135) return 'E';
  if (brg >= 135 && brg < 225) return 'S';
  return 'W';
}

function classifyPhase(onGround, vspeedFpm, altMeters, distKm) {
  const distTag = typeof distKm === 'number' ? `${distKm} km` : '';
  if (onGround || altMeters < 30) {
    return { key: 'landing', label: 'Grond / Taxiën', action: 'Taxiën / Baanklaring (GND/TWR)' };
  }
  if (vspeedFpm < -250 || (altMeters < 2200 && vspeedFpm <= 100)) {
    const base = altMeters < 700 ? 'Eindnadering / Landingsklaring' : 'Nadering / Dalen naar baan';
    return {
      key: 'landing',
      label: distTag ? `Dalend · ${distTag}` : 'Dalend',
      action: distTag ? `${base} (${distTag})` : base
    };
  }
  if (vspeedFpm > 250) {
    const base = altMeters < 1000 ? 'Opstijgen / Startklaring' : 'Uitklimmen / Departure';
    return {
      key: 'takeoff',
      label: distTag ? `Stijgend · ${distTag}` : 'Stijgend',
      action: distTag ? `${base} (${distTag})` : base
    };
  }
  return { key: 'over', label: 'Overvliegend', action: 'Kruishoogte / Radar-overdracht' };
}

// ── 4. Live ADS-B Radar Engine (Alleen echte Flightradar24 data) ────────────
const NL_AIRSPACE_BOUNDS = { n: 53.7, s: 50.6, w: 3.1, e: 7.4 };
let isFetchingAdsb = false;

function isInsideNlAirspace(lat, lon) {
  return lat >= NL_AIRSPACE_BOUNDS.s && lat <= NL_AIRSPACE_BOUNDS.n
    && lon >= NL_AIRSPACE_BOUNDS.w && lon <= NL_AIRSPACE_BOUNDS.e;
}

function parseAdsbRecord(key, arr, ap) {
  const lat = arr[1];
  const lon = arr[2];
  const distKm = haversineKm(ap.lat, ap.lon, lat, lon);
  const track = Math.round(arr[3] || 0);
  const altFt = Math.max(0, Math.round(arr[4] || 0));
  const altMeters = Math.round(altFt * 0.3048);
  const speedKts = Math.max(0, Math.round(arr[5] || 0));
  const speedKmh = Math.round(speedKts * 1.852);
  const aircraftType = (arr[8] || 'Onbekend').trim();
  const registration = (arr[9] || arr[0] || '---').trim();
  const origin = (arr[11] || '---').trim();
  const dest = (arr[12] || '---').trim();
  const flightNumber = (arr[13] || '').trim();
  const onGround = arr[14] === 1;
  const vspeedFpm = Math.round(arr[15] || 0);
  const callsign = (arr[16] || flightNumber || registration || key).trim();
  const airline = (arr[18] || (callsign.length >= 3 ? callsign.substring(0, 3) : '---')).trim().toUpperCase();

  const roundedDistKm = Math.round(distKm * 10) / 10;
  const sector = classifySector(ap, lat, lon, altMeters, vspeedFpm);
  const phase = classifyPhase(onGround, vspeedFpm, altMeters, roundedDistKm);

  return {
    id: key,
    callsign,
    flightNumber: flightNumber || callsign,
    registration,
    airline,
    aircraftType,
    origin,
    dest,
    lat,
    lon,
    distKm: roundedDistKm,
    altFt,
    altMeters,
    speedKts,
    speedKmh,
    track,
    vspeedFpm,
    sector,
    phase
  };
}

function fetchFollowNlAdsb() {
  if (!state.followFlightId) return;
  const old = document.getElementById('adsb-nl-follow-script');
  if (old) old.remove();

  const script = document.createElement('script');
  script.id = 'adsb-nl-follow-script';
  script.src = `https://data-cloud.flightradar24.com/zones/fcgi/feed.js?bounds=${NL_AIRSPACE_BOUNDS.n},${NL_AIRSPACE_BOUNDS.s},${NL_AIRSPACE_BOUNDS.w},${NL_AIRSPACE_BOUNDS.e}&callback=handleFollowNlFeed&_=${Date.now()}`;
  document.head.appendChild(script);
}

function syncFollowFrequency(f) {
  if (!f || !state.followFlightId) return;
  const ap = AIRPORTS[state.airportKey];
  // Kies automatisch Toren (<1000m) -> Approach/Departure (1000-4500m) -> Radar/Overvliegend (>=4500m)
  const targetSecKey = f.altMeters >= 4500 ? 'OVER' : (f.altMeters >= 1000 ? 'N' : f.sector);
  const sec = ap.sectors[targetSecKey] || ap.sectors.OVER;
  if (sec && sec.mount !== state.activeMount) {
    state.activeMount = sec.mount;
    state.activeFreq = sec.freq;
    state.activeChannelLabel = sec.channel;
    const lbl = document.getElementById('activeStationLabel');
    if (lbl) lbl.textContent = `${sec.channel} (${sec.freq} MHz)`;
    const sel = document.getElementById('stationSelect');
    if (sel) sel.value = sec.mount;
    appendVoiceLog(`📻 Volgmodus schakelt frequentie naar ${sec.channel} (${sec.freq} MHz)`);
    if (state.isPlaying) AUDIO.play(state.activeMount);
  }
}

function startFollowFlight(f) {
  if (!f) return;
  state.followFlightId = f.id;
  state.followFlightData = f;
  state.followLeftAirspace = false;
  state.lockedFlightId = f.id;
  syncFollowFrequency(f);
  activateFlightSwitchRed(f, true);
  if (!state.isPlaying) AUDIO.play(state.activeMount);
  fetchFollowNlAdsb();
}

function stopFollowFlight() {
  state.followFlightId = null;
  state.followFlightData = null;
  state.followLeftAirspace = false;
  state.lockedFlightId = null;
  renderFlightBlocks();
  updateTalkingFlightPanel(true);
  updateVoiceIndicatorUI(state.voiceActive);
  if (state.map) updateMapMarkers();
}

window.handleFollowNlFeed = (data) => {
  if (!state.followFlightId || !data || typeof data !== 'object') return;
  const ap = AIRPORTS[state.airportKey];
  const arr = data[state.followFlightId];
  if (Array.isArray(arr) && arr.length >= 14 && isInsideNlAirspace(arr[1], arr[2])) {
    const updated = parseAdsbRecord(state.followFlightId, arr, ap);
    state.followFlightData = updated;
    state.followLeftAirspace = false;
    syncFollowFrequency(updated);
    renderFlightBlocks();
    updateTalkingFlightPanel(false);
    updateVoiceIndicatorUI(state.voiceActive);
    if (state.map) updateMapMarkers();
  } else if (!state.followLeftAirspace) {
    state.followLeftAirspace = true;
    const name = state.followFlightData ? state.followFlightData.callsign : state.followFlightId;
    appendVoiceLog(`🛫 ${name} heeft het Nederlandse luchtruim verlaten.`, true);
    renderFlightBlocks();
    updateTalkingFlightPanel(true);
  }
};

function fetchLiveAdsb() {
  if (isFetchingAdsb) return;
  isFetchingAdsb = true;

  const ap = AIRPORTS[state.airportKey];
  const n = (ap.lat + 0.50).toFixed(3);
  const s = (ap.lat - 0.50).toFixed(3);
  const w = (ap.lon - 0.85).toFixed(3);
  const e = (ap.lon + 0.85).toFixed(3);

  const old = document.getElementById('adsb-jsonp-script');
  if (old) old.remove();

  const script = document.createElement('script');
  script.id = 'adsb-jsonp-script';
  script.src = `https://data-cloud.flightradar24.com/zones/fcgi/feed.js?bounds=${n},${s},${w},${e}&callback=handleTorenAdsbFeed&_=${Date.now()}`;
  script.onerror = () => {
    isFetchingAdsb = false;
    setAdsbStatus('Live feed niet bereikbaar', 'red');
  };
  document.head.appendChild(script);

  if (state.followFlightId) {
    fetchFollowNlAdsb();
  }

  setTimeout(() => { isFetchingAdsb = false; }, 5500);
}

window.handleTorenAdsbFeed = (data) => {
  isFetchingAdsb = false;
  const ap = AIRPORTS[state.airportKey];
  if (!data || typeof data !== 'object') {
    setAdsbStatus('Geen ADS-B data ontvangen', 'red');
    return;
  }

  const parsed = [];
  for (const key of Object.keys(data)) {
    if (key === 'full_count' || key === 'version' || key === 'stats') continue;
    const arr = data[key];
    if (!Array.isArray(arr) || arr.length < 14) continue;

    const distKm = haversineKm(ap.lat, ap.lon, arr[1], arr[2]);
    if (distKm > ap.radiusKm) continue;
    parsed.push(parseAdsbRecord(key, arr, ap));
  }

  // Sorteer op afstand tot het vliegveld (dichtstbijzijnde / meest actieve op toren eerst)
  parsed.sort((a, b) => a.distKm - b.distKm);
  state.flights = parsed;

  setAdsbStatus(`LIVE ADS-B (${parsed.length} rond ${ap.iata})`, parsed.length > 0 ? 'green' : 'gold');
  renderSectorCounts();
  renderFlightBlocks();
  updateTalkingFlightPanel();
  updateVoiceIndicatorUI(state.voiceActive);
  updateMapMarkers();
};

function setAdsbStatus(text, color) {
  const badge = document.getElementById('adsbStatusBadge');
  const sideText = document.getElementById('sidebarStatusText');
  const dot = document.getElementById('adsbPulseDot');
  if (badge) {
    badge.className = `pill-tag ${color}`;
    badge.textContent = color === 'green' ? `● ${text}` : `⏳ ${text}`;
  }
  if (sideText) sideText.textContent = text;
  if (dot) {
    dot.className = 'live-pulse-dot ' + (color === 'green' ? 'online' : (color === 'red' ? 'error' : ''));
  }
}

// ── 5. Audio Engine (100% Echte LiveATC Streams, 0% Computerstemmen) ─────────
function findMp3SyncBounds(bytes) {
  let firstSync = -1;
  let lastSync = -1;
  for (let i = 0; i < bytes.length - 3; i++) {
    if (
      bytes[i] === 0xFF &&
      (bytes[i + 1] & 0xE6) === 0xE2 &&
      (bytes[i + 2] & 0xF0) !== 0xF0 &&
      (bytes[i + 2] & 0xF0) !== 0x00 &&
      (bytes[i + 2] & 0x0C) !== 0x0C
    ) {
      if (firstSync < 0) firstSync = i;
      lastSync = i;
    }
  }
  return { firstSync, lastSync };
}

class LiveAudioEngine {
  constructor() {
    this.audioEl = null;
    this.audioCtx = null;
    this.streamSource = null;
    this.analyser = null;
    this.freqBuf = null;
    this.sessionId = 0;
    this.vuAnimId = null;
    this.lastTalkMs = 0;
    this.playStartedAt = 0;
    this.hasAnalyser = false;
    this.safariAbort = null;
    this.safariRms = 0;
    this.safariRmsAt = 0;
    this.safariWave = null;
    this.noiseFloor = 0.014;
    this.speechStreak = 0;
    this.hadSilenceGap = true;
    this.pendingNewComm = false;
    this.lastAutoSwitchMs = 0;
  }

  init() {
    this.audioEl = document.getElementById('liveAtcAudio');
    if (this.audioEl) {
      const reconnectStream = () => {
        if (!state.isPlaying) return;
        const sub = document.getElementById('streamStatusTxt');
        if (sub) sub.textContent = 'Verbinding herstellen met d.liveatc.net...';
        setTimeout(() => {
          if (state.isPlaying) this.play(state.activeMount);
        }, 2500);
      };
      this.audioEl.addEventListener('error', reconnectStream);
      this.audioEl.addEventListener('ended', reconnectStream);
    }
    this.startVuLoop();
  }

  ensureContext() {
    if (!this.audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.audioCtx = new AC();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    // Gebruik voor alle browsers (Brave, Chrome, Safari, iOS/iPadOS, Firefox) de universele
    // stream-analyser via fetch + decodeAudioData, zodat <audio> 100% native zonder
    // crossorigin/captureStream-blokkades blijft doorspelen.
    this.hasAnalyser = false;
  }

  stopSafariAnalyser() {
    if (this.safariAbort) {
      try { this.safariAbort.abort(); } catch (e) {}
      this.safariAbort = null;
    }
    this.safariRms = 0;
    this.safariRmsAt = 0;
    this.safariWave = null;
    this.noiseFloor = 0.014;
    this.speechStreak = 0;
    this.hadSilenceGap = true;
    this.pendingNewComm = false;
    this.lastAutoSwitchMs = 0;
  }

  async startSafariAnalyser(mount, sid) {
    this.stopSafariAnalyser();
    if (!this.audioCtx) return;
    const ctrl = new AbortController();
    this.safariAbort = ctrl;
    const url = `https://d.liveatc.net/${mount}?nocache=${Date.now()}_vu`;

    try {
      const resp = await fetch(url, { signal: ctrl.signal });
      if (!resp.ok || !resp.body) return;
      const reader = resp.body.getReader();
      let buf = new Uint8Array(0);

      while (state.isPlaying && sid === this.sessionId && !ctrl.signal.aborted) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.length === 0) continue;

        const merged = new Uint8Array(buf.length + value.length);
        merged.set(buf, 0);
        merged.set(value, buf.length);
        buf = merged;

        if (buf.length >= 1200) {
          const { firstSync, lastSync } = findMp3SyncBounds(buf);
          if (firstSync >= 0 && lastSync > firstSync && (lastSync - firstSync) >= 700) {
            const sliceCopy = buf.slice(firstSync, lastSync).buffer;
            buf = buf.slice(lastSync);
            try {
              const decoded = await this.audioCtx.decodeAudioData(sliceCopy);
              if (sid !== this.sessionId || !state.isPlaying) break;
              const ch = decoded.getChannelData(0);
              if (ch && ch.length > 0) {
                let sum = 0;
                const bins = 64;
                const step = Math.max(1, Math.floor(ch.length / bins));
                const wave = new Float32Array(bins);
                for (let b = 0; b < bins; b++) {
                  const idx = Math.min(ch.length - 1, b * step);
                  wave[b] = ch[idx];
                }
                for (let i = 0; i < ch.length; i++) {
                  sum += ch[i] * ch[i];
                }
                const chunkRms = Math.sqrt(sum / ch.length);
                this.safariRms = chunkRms;
                this.safariRmsAt = Date.now();
                this.safariWave = wave;

                if (chunkRms > 0 && chunkRms < 0.95) {
                  if (chunkRms < this.noiseFloor) {
                    this.noiseFloor = this.noiseFloor * 0.75 + chunkRms * 0.25;
                  } else {
                    this.noiseFloor = Math.min(0.035, this.noiseFloor * 0.96 + chunkRms * 0.04);
                  }
                }
                const softThreshold = Math.max(0.018, this.noiseFloor * 1.9);
                const strongThreshold = Math.max(0.026, this.noiseFloor * 2.5);
                if (chunkRms > softThreshold && chunkRms < 0.95) {
                  this.speechStreak += 1;
                  if (chunkRms > strongThreshold || this.speechStreak >= 2) {
                    const longBurst = this.lastAutoSwitchMs > 0 && (this.safariRmsAt - this.lastAutoSwitchMs > 3500);
                    if (!state.voiceActive || this.hadSilenceGap || longBurst) {
                      this.pendingNewComm = true;
                      this.lastAutoSwitchMs = this.safariRmsAt;
                    }
                    this.hadSilenceGap = false;
                    this.lastTalkMs = this.safariRmsAt;
                  }
                } else {
                  this.speechStreak = 0;
                  this.hadSilenceGap = true;
                }
              }
            } catch (e) {
              // Onvolledig MP3-frame overslaan en volgende chunk afwachten
            }
          } else if (buf.length > 32768) {
            buf = new Uint8Array(0);
          }
        }
      }
    } catch (e) {
      // AbortError of netwerkonderbreking bij zenderwissel/stop
    }
  }

  play(mount) {
    if (!this.audioEl) return;
    this.ensureContext();
    this.stopSafariAnalyser();
    this.sessionId++;
    const sid = this.sessionId;
    const url = `https://d.liveatc.net/${mount}?nocache=${Date.now()}`;

    const sub = document.getElementById('streamStatusTxt');
    if (sub) sub.textContent = `Verbinden met ${mount}...`;
    const playTxt = document.getElementById('mainPlayText');
    if (playTxt) playTxt.textContent = 'VERBINDEN...';

    try {
      this.audioEl.pause();
      this.audioEl.muted = false;
      this.audioEl.volume = 1.0;
      this.audioEl.src = url;
      this.audioEl.load();
      const p = this.audioEl.play();
      if (p && p.then) {
        p.then(() => {
          if (sid !== this.sessionId) return;
          state.isPlaying = true;
          this.playStartedAt = Date.now();
          this.ensureContext();
          if (!this.hasAnalyser) {
            setTimeout(() => {
              if (sid === this.sessionId && state.isPlaying) {
                this.startSafariAnalyser(mount, sid);
              }
            }, 500);
          }
          this.updatePlayUI();
          const activeNow = state.switchFlashUntil > Date.now();
          state.voiceActive = activeNow;
          updateVoiceIndicatorUI(activeNow);
          if (sub) sub.textContent = `🔴 Live verbonden (${mount}) — direct geluid actief`;
          appendVoiceLog(`📻 Afgestemd op ${state.activeChannelLabel} (${state.activeFreq} MHz)`);
        }).catch((err) => {
          if (err && err.name === 'AbortError') return;
          this.updatePlayUI();
          if (sub) sub.textContent = 'Klik op SPEEL LIVE TOREN om audio te starten';
        });
      }
    } catch (e) {
      this.updatePlayUI();
    }
  }

  stop() {
    this.sessionId++;
    state.isPlaying = false;
    state.voiceActive = false;
    state.switchFlashUntil = 0;
    this.lastTalkMs = 0;
    this.playStartedAt = 0;
    this.stopSafariAnalyser();
    updateVoiceIndicatorUI(false);
    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.removeAttribute('src');
        this.audioEl.load();
      } catch (e) {}
    }
    this.updatePlayUI();
    const sub = document.getElementById('streamStatusTxt');
    if (sub) sub.textContent = 'Radio gepauzeerd';
  }

  toggle() {
    if (state.isPlaying) this.stop();
    else this.play(state.activeMount);
  }

  updatePlayUI() {
    const btn = document.getElementById('btnMainPlay');
    const icon = document.getElementById('mainPlayIcon');
    const txt = document.getElementById('mainPlayText');
    const sideBtn = document.getElementById('btnSidebarMute');
    const sideIcon = document.getElementById('sidebarAudioIcon');

    if (btn) btn.classList.toggle('playing', state.isPlaying);
    if (icon) icon.textContent = state.isPlaying ? '⏸' : '▶';
    if (txt) txt.textContent = state.isPlaying ? 'PAUZEER LIVE TOREN' : 'SPEEL LIVE TOREN';
    if (sideBtn) sideBtn.classList.toggle('active', state.isPlaying);
    if (sideIcon) sideIcon.textContent = state.isPlaying ? '🔊' : '🔇';
  }

  startVuLoop() {
    const canvas = document.getElementById('vuCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      this.vuAnimId = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = 'rgba(6, 12, 24, 0.9)';
      ctx.fillRect(0, 0, w, h);

      const nowMs = Date.now();
      let rms = 0;
      const usingSafariStream = state.isPlaying && !this.hasAnalyser && this.safariRmsAt > 0 && (nowMs - this.safariRmsAt < 2500);

      if (state.isPlaying && this.hasAnalyser && this.analyser && this.freqBuf) {
        this.analyser.getByteTimeDomainData(this.freqBuf);
        let sum = 0;
        for (let i = 0; i < this.freqBuf.length; i++) {
          const v = (this.freqBuf[i] - 128) / 128;
          sum += v * v;
        }
        rms = Math.sqrt(sum / this.freqBuf.length);
      } else if (usingSafariStream) {
        rms = this.safariRms;
      }

      const isSwitchFlash = state.switchFlashUntil > nowMs;
      const isTalking = isSwitchFlash || (state.isPlaying && Boolean(this.lastTalkMs && nowMs - this.lastTalkMs < 1100));

      if (state.isPlaying && this.hasAnalyser && this.freqBuf) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = isTalking ? '#ef4444' : '#38bdf8';
        ctx.beginPath();
        const step = w / this.freqBuf.length;
        for (let i = 0; i < this.freqBuf.length; i++) {
          const y = (this.freqBuf[i] / 255) * h;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * step, y);
        }
        ctx.stroke();
      } else if (usingSafariStream && this.safariWave) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = isTalking ? '#ef4444' : '#38bdf8';
        ctx.beginPath();
        const step = w / this.safariWave.length;
        for (let i = 0; i < this.safariWave.length; i++) {
          const y = (h / 2) + (this.safariWave[i] * h * 1.4);
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * step, y);
        }
        ctx.stroke();
      } else if (state.isPlaying) {
        // Wachtend op eerste gedecodeerde audioframe
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isTalking ? '#ef4444' : '#38bdf8';
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y = (h / 2) + Math.sin((x * 0.06) + (nowMs * 0.006)) * (h * 0.12);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();
      }

      const becameTalking = isTalking && !state.voiceActive;
      const isNewComm = becameTalking || (isTalking && this.pendingNewComm);
      if (isTalking !== state.voiceActive || isNewComm) {
        state.voiceActive = isTalking;
        if (isNewComm) {
          this.pendingNewComm = false;
          if (!state.lockedFlightId) {
            advanceTalkingFlight();
          }
        }
        updateVoiceIndicatorUI(isTalking);
      }
      if (isTalking && (isNewComm || nowMs - state.lastVoiceLogMs > 6500)) {
        const activeFlight = getActiveCommunicatingFlight();
        const activeFlightId = activeFlight ? activeFlight.id : '__none__';
        const flightChanged = activeFlightId !== state.lastLoggedFlightId;
        if (flightChanged || (nowMs - state.lastVoiceLogMs > 1500)) {
          state.lastVoiceLogMs = nowMs;
          state.lastLoggedFlightId = activeFlightId;
          if (activeFlight) {
            appendVoiceLog(
              `🔴 CONTACT (${state.activeFreq} MHz) — ${activeFlight.callsign} (${activeFlight.registration} · ${activeFlight.aircraftType}) · ${activeFlight.phase.action}`,
              true
            );
          } else {
            appendVoiceLog(`🔴 CONTACT op ${state.activeFreq} MHz (${state.activeChannelLabel})`, true);
          }
        }
      }
    };
    draw();
  }
}

const AUDIO = new LiveAudioEngine();

function updateVoiceIndicatorUI(isTalking) {
  const led = document.getElementById('voiceLedDot');
  const pill = document.getElementById('voiceStatusPill');
  const panel = document.getElementById('commActiveCard');
  const talkingBox = document.getElementById('talkingFlightBox');
  const logPanel = document.querySelector('.log-panel');
  const activeFlight = getActiveCommunicatingFlight();
  const activeId = activeFlight ? activeFlight.id : null;

  if (led) led.classList.toggle('on', isTalking);
  if (panel) panel.classList.toggle('voice-active', isTalking);
  if (talkingBox) talkingBox.classList.toggle('voice-active', isTalking);
  if (logPanel) logPanel.classList.toggle('voice-active', isTalking);

  // Licht ook het actieve sector-blok (N/O/Z/W/Overvliegend) op tijdens spraak
  document.querySelectorAll('.sector-block').forEach(btn => {
    btn.classList.toggle('voice-active', isTalking && btn.dataset.sector === state.sector);
  });

  // Licht het communicerende vliegtuigblok op in de lijst
  document.querySelectorAll('.flight-square-card').forEach(card => {
    const isTarget = Boolean(activeId && card.dataset.flightId === activeId);
    card.classList.toggle('active-target', isTarget);
    card.classList.toggle('voice-talking', isTalking && isTarget);
    const badge = card.querySelector('.fsc-talk-badge');
    if (badge) {
      badge.textContent = (isTalking && isTarget) ? '🎙️ SPREEKT MET TOREN' : (isTarget ? '📻 Geselecteerd voor toren' : '');
      badge.style.display = isTarget ? 'inline-flex' : 'none';
    }
  });

  // Werk de live statusbadge in het communicatiepaneel bij met het callsign
  const liveTag = document.getElementById('talkingLiveBanner');
  if (liveTag) {
    liveTag.classList.toggle('active', isTalking);
    const liveSpan = liveTag.querySelector('span');
    if (liveSpan && activeFlight) {
      const isFollowing = Boolean(state.followFlightId && activeFlight.id === state.followFlightId);
      liveSpan.textContent = isFollowing
        ? (state.followLeftAirspace
          ? `✈️ NL-LUCHTRUIM VERLATEN: ${activeFlight.callsign} (${activeFlight.registration})`
          : `🛰️ VOLGT IN NL-LUCHTRUIM: ${activeFlight.callsign} (${activeFlight.registration} · ${activeFlight.aircraftType})`)
        : (isTalking
          ? `🎙️ SPREEKT MET TOREN: ${activeFlight.callsign} (${activeFlight.registration} · ${activeFlight.aircraftType})`
          : `📻 Klaar op frequentie: ${activeFlight.callsign}`);
    }
  }

  if (pill) {
    if (!state.isPlaying) {
      pill.className = 'pill-tag muted';
      pill.textContent = '🔇 Standby';
    } else if (isTalking) {
      pill.className = 'pill-tag red';
      pill.textContent = activeFlight
        ? `🎙️ SPREEKT: ${activeFlight.callsign}`
        : '🎙️ STEM ACTIEF (Toren/Cockpit)';
    } else {
      pill.className = 'pill-tag cyan';
      pill.textContent = activeFlight
        ? `📻 Luisteren (${activeFlight.callsign})`
        : '📻 Luisteren (Squelch)';
    }
  }
  if (state.map) updateMapMarkers();
}

// ── 6. Opname Studio: WAV (PCM) en MP3 (Live Stream Capture) ────────────────
class DualRecorderEngine {
  constructor() {
    this.rawMp3Chunks = [];
    this.abortCtrl = null;
    this.timerId = null;
    this.startTime = 0;
  }

  async start(format) {
    if (state.isRecording) return;
    if (!state.isPlaying) {
      AUDIO.play(state.activeMount);
    }
    AUDIO.ensureContext();

    this.rawMp3Chunks = [];
    state.isRecording = true;
    state.recordFormat = format;
    this.startTime = Date.now();
    this.abortCtrl = new AbortController();

    this.updateRecUI(true, format);
    this.timerId = setInterval(() => this.tickTimer(), 500);
    appendVoiceLog(`⏺️ Opname gestart in ${format.toUpperCase()}-formaat (${state.activeFreq} MHz)`);

    const streamUrl = `https://d.liveatc.net/${state.activeMount}?nocache=${Date.now()}`;
    try {
      const resp = await fetch(streamUrl, { signal: this.abortCtrl.signal });
      if (!resp.ok || !resp.body) throw new Error('Stream niet bereikbaar');
      const reader = resp.body.getReader();
      while (state.isRecording) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && value.length > 0) {
          this.rawMp3Chunks.push(value);
        }
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        console.warn('[Opname] Stream leesfout:', e);
      }
    }
  }

  async stop() {
    if (!state.isRecording) return;
    state.isRecording = false;
    clearInterval(this.timerId);
    if (this.abortCtrl) {
      try { this.abortCtrl.abort(); } catch (e) {}
    }

    let actualFormat = state.recordFormat || 'wav';
    const activeFlight = getActiveCommunicatingFlight();
    const tag = activeFlight ? activeFlight.callsign : AIRPORTS[state.airportKey].icao;
    const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19);
    const durationSec = Math.max(1, (Date.now() - this.startTime) / 1000);

    const mp3Blob = new Blob(this.rawMp3Chunks, { type: 'audio/mpeg' });
    let finalBlob = mp3Blob;

    if (actualFormat === 'wav') {
      try {
        AUDIO.ensureContext();
        const rawBytes = new Uint8Array(await mp3Blob.arrayBuffer());
        const { firstSync, lastSync } = findMp3SyncBounds(rawBytes);
        const framedBuf = (firstSync >= 0 && lastSync > firstSync)
          ? rawBytes.slice(firstSync, lastSync).buffer
          : rawBytes.buffer;
        const decoded = await AUDIO.audioCtx.decodeAudioData(framedBuf);
        const channelData = decoded.getChannelData(0);
        finalBlob = this.encodeWav(channelData, decoded.sampleRate);
      } catch (e) {
        console.warn('[Opname] WAV decodering fallback naar MP3:', e);
        actualFormat = 'mp3';
        finalBlob = mp3Blob;
      }
    }

    const filename = `Torenradio_${AIRPORTS[state.airportKey].icao}_${tag}_${stamp}.${actualFormat}`;
    const url = URL.createObjectURL(finalBlob);
    this.saveAndDownload(finalBlob, url, filename, actualFormat, durationSec);
    this.updateRecUI(false, null);
  }

  mergeFloat32(chunks) {
    let total = 0;
    for (const c of chunks) total += c.length;
    const out = new Float32Array(total);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.length;
    }
    return out;
  }

  floatToInt16(floatArr) {
    const int16 = new Int16Array(floatArr.length);
    for (let i = 0; i < floatArr.length; i++) {
      const s = Math.max(-1, Math.min(1, floatArr[i]));
      int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return int16;
  }

  encodeWav(samples, sampleRate) {
    const pcm = this.floatToInt16(samples);
    const buffer = new ArrayBuffer(44 + pcm.length * 2);
    const view = new DataView(buffer);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + pcm.length * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, pcm.length * 2, true);
    let idx = 44;
    for (let i = 0; i < pcm.length; i++) {
      view.setInt16(idx, pcm[i], true);
      idx += 2;
    }
    return new Blob([view], { type: 'audio/wav' });
  }

  encodeMp3(samples, sampleRate) {
    const pcm = this.floatToInt16(samples);
    const encoder = new window.lamejs.Mp3Encoder(1, sampleRate, 128);
    const mp3Data = [];
    const blockSize = 1152;
    for (let i = 0; i < pcm.length; i += blockSize) {
      const chunk = pcm.subarray(i, i + blockSize);
      const buf = encoder.encodeBuffer(chunk);
      if (buf.length > 0) mp3Data.push(buf);
    }
    const endBuf = encoder.flush();
    if (endBuf.length > 0) mp3Data.push(endBuf);
    return new Blob(mp3Data, { type: 'audio/mp3' });
  }

  saveAndDownload(blob, url, filename, format, durationSec) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    state.recordings.unshift({
      filename,
      url,
      format: format.toUpperCase(),
      duration: Math.max(1, Math.round(durationSec)),
      station: `${state.activeChannelLabel} (${state.activeFreq} MHz)`,
      time: new Date().toLocaleTimeString('nl-NL')
    });
    renderRecordingsArchive();
    appendVoiceLog(`💾 Opname opgeslagen: ${filename}`);
  }

  tickTimer() {
    const sec = Math.floor((Date.now() - this.startTime) / 1000);
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    const el = document.getElementById('recordTimerDisp');
    if (el) el.textContent = `${mm}:${ss}`;
  }

  updateRecUI(active, format) {
    const btnWav = document.getElementById('btnRecWav');
    const btnMp3 = document.getElementById('btnRecMp3');
    const btnStop = document.getElementById('btnRecStop');
    const status = document.getElementById('recordStatusLine');
    const timer = document.getElementById('recordTimerDisp');

    if (btnWav) {
      btnWav.disabled = active;
      btnWav.classList.toggle('recording-active', active && format === 'wav');
    }
    if (btnMp3) {
      btnMp3.disabled = active;
      btnMp3.classList.toggle('recording-active', active && format === 'mp3');
    }
    if (btnStop) btnStop.disabled = !active;
    if (status) {
      status.textContent = active
        ? `🔴 Opnemen (${format.toUpperCase()})...`
        : 'WAV of MP3 direct opnemen';
    }
    if (!active && timer) timer.textContent = '00:00';
  }
}

const RECORDER = new DualRecorderEngine();

// ── 7. UI Rendering (Vierkante Blokken & Communicatiekaart) ──────────────────
function getSectorFlights(sectorKey) {
  return state.flights.filter(f => f.sector === sectorKey);
}

function getTalkingCandidates() {
  const secFlights = getSectorFlights(state.sector);
  const pool = secFlights.length > 0 ? secFlights : state.flights;
  return pool.slice(0, 6);
}

function getActiveCommunicatingFlight() {
  if (state.followFlightId && state.followFlightData) {
    return state.followFlightData;
  }
  if (state.lockedFlightId) {
    const found = state.flights.find(f => f.id === state.lockedFlightId);
    if (found) return found;
  }
  const candidates = getTalkingCandidates();
  if (candidates.length === 0) return null;
  if (state.currentTalkingFlightId) {
    const cur = candidates.find(f => f.id === state.currentTalkingFlightId);
    if (cur) return cur;
  }
  const chosen = candidates[state.activeTalkIndex % candidates.length];
  state.currentTalkingFlightId = chosen.id;
  return chosen;
}

function activateFlightSwitchRed(flight, shouldLog = true) {
  const now = Date.now();
  state.switchFlashUntil = now + 1500;
  state.voiceActive = true;
  renderFlightBlocks();
  updateTalkingFlightPanel(true);
  updateVoiceIndicatorUI(true);
  if (shouldLog && flight) {
    state.lastVoiceLogMs = now;
    state.lastLoggedFlightId = flight.id;
    appendVoiceLog(
      `🔴 CONTACT (${state.activeFreq} MHz) — ${flight.callsign} (${flight.registration} · ${flight.aircraftType}) · ${flight.phase.action}`,
      true
    );
  }
}

function advanceTalkingFlight() {
  if (state.lockedFlightId) return;
  const candidates = getTalkingCandidates();
  if (candidates.length === 0) return;
  if (candidates.length > 1) {
    state.activeTalkIndex = (state.activeTalkIndex + 1) % candidates.length;
  } else {
    state.activeTalkIndex = 0;
  }
  const chosen = candidates[state.activeTalkIndex];
  state.currentTalkingFlightId = chosen.id;
  activateFlightSwitchRed(chosen, false);
}

function renderSectorCounts() {
  const ap = AIRPORTS[state.airportKey];
  ['N', 'E', 'S', 'W', 'OVER'].forEach(sec => {
    const el = document.getElementById(`countSector${sec}`);
    if (el) el.textContent = getSectorFlights(sec).length;
    const nameEl = document.getElementById(`nameSector${sec}`);
    if (nameEl && ap.sectors[sec]) nameEl.textContent = ap.sectors[sec].label;
    const freqEl = document.getElementById(`freqSector${sec}`);
    if (freqEl && ap.sectors[sec]) freqEl.textContent = `${ap.sectors[sec].freq} MHz`;
  });
}

function renderFlightBlocks() {
  const grid = document.getElementById('flightsBlocksGrid');
  const heading = document.getElementById('sectorFlightsHeading');
  if (!grid) return;

  const ap = AIRPORTS[state.airportKey];
  const secInfo = ap.sectors[state.sector];
  const list = getSectorFlights(state.sector);
  let displayList = [...list];
  if (state.followFlightId && state.followFlightData) {
    displayList = displayList.filter(x => x.id !== state.followFlightId);
    displayList.unshift(state.followFlightData);
  }

  if (heading) heading.textContent = `✈️ Vliegtuigen in sector ${secInfo.label} (${list.length})`;

  if (displayList.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-card">
        Geen live ADS-B vliegtuigen gedetecteerd in sector <strong>${secInfo.label}</strong> rond ${ap.name} (${ap.icao}).
        Klik op een andere sector (Noord, Oost, Zuid, West, Overvliegend) of wacht op de volgende radar-update.
      </div>`;
    return;
  }

  const activeFlight = getActiveCommunicatingFlight();
  const activeId = activeFlight ? activeFlight.id : null;

  grid.innerHTML = '';
  for (const f of displayList) {
    const isSelected = state.lockedFlightId === f.id;
    const isTarget = Boolean(activeId && f.id === activeId);
    const isTalking = state.voiceActive && isTarget;

    const card = document.createElement('div');
    card.dataset.flightId = f.id;
    card.className = 'flight-square-card'
      + (isSelected ? ' selected' : '')
      + (isTarget ? ' active-target' : '')
      + (isTalking ? ' voice-talking' : '');
    card.innerHTML = `
      <div class="fsc-talk-badge" style="display:${isTarget ? 'inline-flex' : 'none'}">
        ${isTalking ? '🎙️ SPREEKT MET TOREN' : '📻 Geselecteerd voor toren'}
      </div>
      <div class="fsc-top">
        <span class="fsc-callsign">${f.callsign}</span>
        <span class="fsc-phase-pill ${f.phase.key}">${f.phase.label}</span>
      </div>
      <div class="fsc-sub">Nr: <strong>${f.flightNumber}</strong> &bull; Reg: <strong>${f.registration}</strong> &bull; ${f.aircraftType}</div>
      <div class="fsc-route">🛫 ${f.origin} ➔ 🛬 ${f.dest}</div>
      <div class="fsc-metrics">
        <div>Hoogte: <strong>${f.altMeters} m</strong></div>
        <div>Snelheid: <strong>${f.speedKmh} km/u</strong></div>
        <div>Koers: <strong>${f.track}°</strong></div>
        <div>Afstand: <strong>${f.distKm} km</strong></div>
      </div>
      <div class="fsc-footer">
        <span>${f.phase.action}</span>
        <button type="button" class="btn-follow-nl${state.followFlightId === f.id ? ' active' : ''}" title="Volg dit toestel tot het NL-luchtruim verlaat">
          ${state.followFlightId === f.id ? '🛰️ Volgt NL' : '🎯 Volg NL'}
        </button>
      </div>
    `;
    const followBtn = card.querySelector('.btn-follow-nl');
    if (followBtn) {
      followBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.followFlightId === f.id) {
          stopFollowFlight();
        } else {
          startFollowFlight(f);
        }
      });
    }
    card.addEventListener('click', () => {
      state.lockedFlightId = f.id;
      activateFlightSwitchRed(f, true);
      if (!state.isPlaying) AUDIO.play(state.activeMount);
    });
    grid.appendChild(card);
  }
}

function updateTalkingFlightPanel(flash = false) {
  const box = document.getElementById('talkingFlightBox');
  if (!box) return;
  const f = getActiveCommunicatingFlight();
  box.classList.toggle('voice-active', Boolean(state.voiceActive && f));
  if (!f) {
    box.innerHTML = `
      <div class="tf-empty">
        Geen actief toestel in deze sector geselecteerd. Zodra live ADS-B data in deze sector beschikbaar is, ziet u hier direct welk vliegtuig communiceert.
      </div>`;
    return;
  }

  const isTalking = state.voiceActive;
  const isLocked = Boolean(state.lockedFlightId);
  const isFollowing = Boolean(state.followFlightId && f.id === state.followFlightId);
  const bannerText = isFollowing
    ? (state.followLeftAirspace
      ? `✈️ NL-LUCHTRUIM VERLATEN: ${f.callsign} (${f.registration})`
      : `🛰️ VOLGT IN NL-LUCHTRUIM: ${f.callsign} (${f.registration} · ${f.aircraftType})`)
    : (isTalking
      ? `🎙️ SPREEKT MET TOREN: ${f.callsign} (${f.registration} · ${f.aircraftType})`
      : `📻 Klaar op frequentie: ${f.callsign}`);
  const modeActionHtml = isFollowing
    ? `<button type="button" id="btnStopFollowNl" class="btn-unlock-talk" title="Stop met volgen in NL-luchtruim">✕ Stop volgen</button>`
    : (isLocked
      ? `<button type="button" id="btnUnlockAutoTalk" class="btn-unlock-talk" title="Laat dit blok weer automatisch verspringen bij spraak">🔓 Auto-verspringen</button>`
      : `<span class="auto-jump-tag">🔄 Auto-verspringend</span>`);

  box.innerHTML = `
    <div id="talkingLiveBanner" class="talking-live-banner${isTalking ? ' active' : ''}">
      <span>${bannerText}</span>
      ${modeActionHtml}
    </div>
    <div class="tf-header">
      <div>
        <span class="tf-callsign">${f.callsign}</span>
        <span style="font-size:0.78rem;color:#cbd5e1;margin-left:6px;">Vluchtnr: <strong>${f.flightNumber}</strong></span>
      </div>
      <span class="tf-reg">${f.registration} &bull; ${f.aircraftType}</span>
    </div>
    <div class="tf-grid">
      <div class="tf-cell"><span class="tf-lbl">Route</span><span class="tf-val">${f.origin} ➔ ${f.dest}</span></div>
      <div class="tf-cell"><span class="tf-lbl">Maatschappij</span><span class="tf-val">${f.airline}</span></div>
      <div class="tf-cell"><span class="tf-lbl">Handeling</span><span class="tf-val">${f.phase.action}</span></div>
      <div class="tf-cell"><span class="tf-lbl">Hoogte</span><span class="tf-val">${f.altMeters} m (${f.altFt} ft)</span></div>
      <div class="tf-cell"><span class="tf-lbl">Snelheid</span><span class="tf-val">${f.speedKmh} km/u (${f.speedKts} kt)</span></div>
      <div class="tf-cell"><span class="tf-lbl">Koers / V-snelheid</span><span class="tf-val">${f.track}° · ${f.vspeedFpm >= 0 ? '+' : ''}${f.vspeedFpm} fpm</span></div>
      <div class="tf-cell"><span class="tf-lbl">Sector / Afstand</span><span class="tf-val">${f.sector} · ${f.distKm} km</span></div>
      <div class="tf-cell"><span class="tf-lbl">Status</span><span class="tf-val">${isTalking ? '🔴 In gesprek' : '🔵 Luisteren'}</span></div>
    </div>
  `;

  const stopFollowBtn = document.getElementById('btnStopFollowNl');
  if (stopFollowBtn) {
    stopFollowBtn.addEventListener('click', () => stopFollowFlight());
  }

  const unlockBtn = document.getElementById('btnUnlockAutoTalk');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', () => {
      state.lockedFlightId = null;
      const nextFlight = getActiveCommunicatingFlight();
      activateFlightSwitchRed(nextFlight, true);
    });
  }

  if (flash) {
    box.classList.remove('tx-flash');
    void box.offsetWidth;
    box.classList.add('tx-flash');
  }
}

function renderRecordingsArchive() {
  const grid = document.getElementById('recordingsGrid');
  const badge = document.getElementById('sidebarRecBadge');
  if (badge) badge.textContent = state.recordings.length;
  if (!grid) return;

  if (state.recordings.length === 0) {
    grid.innerHTML = `<div class="empty-state-card">Nog geen opnames gemaakt. Start een live stream en klik op <strong>Neem op (WAV)</strong> of <strong>Neem op (MP3)</strong>.</div>`;
    return;
  }

  grid.innerHTML = '';
  for (const r of state.recordings) {
    const card = document.createElement('div');
    card.className = 'rec-card';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <strong style="font-size:0.8rem;word-break:break-all;">${r.filename}</strong>
        <span class="pill-tag cyan">${r.format}</span>
      </div>
      <div style="font-size:0.72rem;color:#94a3b8;">${r.station} &bull; ${r.time} &bull; ${r.duration}s</div>
      <audio controls src="${r.url}"></audio>
      <div class="rec-card-foot">
        <span>Klaar om te downloaden</span>
        <a class="btn-dl" href="${r.url}" download="${r.filename}">💾 Download .${r.format.toLowerCase()}</a>
      </div>
    `;
    grid.appendChild(card);
  }
}

function appendVoiceLog(msg, isVoice = false) {
  const box = document.getElementById('voiceLogBox');
  if (!box) return;
  const line = document.createElement('div');
  const isContact = isVoice || /contact/i.test(msg);
  line.className = 'log-entry' + (isContact ? ' voice' : '');
  const now = new Date().toLocaleTimeString('nl-NL');
  line.textContent = `[${now}] ${msg}`;
  box.prepend(line);
  while (box.children.length > 40) box.removeChild(box.lastChild);
}

// ── 8. Vliegveld & Sector Wissel ────────────────────────────────────────────
function selectAirport(icao) {
  const ap = AIRPORTS[icao] || AIRPORTS.EHAM;
  state.airportKey = ap.icao;
  state.lockedFlightId = null;
  state.flights = [];
  isFetchingAdsb = false;

  const heading = document.getElementById('airportHeading');
  if (heading) heading.textContent = `${ap.flag || '🇳🇱'} ${ap.name} (${ap.icao})`;

  const sel = document.getElementById('stationSelect');
  if (sel) {
    sel.innerHTML = '';
    for (const ch of ap.channels) {
      const opt = document.createElement('option');
      opt.value = ch.id;
      opt.dataset.freq = ch.freq;
      opt.textContent = ch.name;
      sel.appendChild(opt);
    }
  }

  renderSectorCounts();
  selectSector(state.sector, state.isPlaying);
  if (state.map) {
    state.map.setView([ap.lat, ap.lon], 10);
    setPreferredMapLayerForAirport(ap.icao);
    drawAirportRunwaysAndApproaches();
    updateMapMarkers();
  }
  setAdsbStatus(`Laden van ${ap.icao}...`, 'gold');
  fetchLiveAdsb();
}

function selectSector(sectorKey, autoTune = true) {
  state.sector = sectorKey;
  state.lockedFlightId = null;
  state.currentTalkingFlightId = null;
  state.activeTalkIndex = 0;

  document.querySelectorAll('.sector-block').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sector === sectorKey);
  });

  const ap = AIRPORTS[state.airportKey];
  const sec = ap.sectors[sectorKey];
  state.activeMount = sec.mount;
  state.activeFreq = sec.freq;
  state.activeChannelLabel = sec.channel;

  const lbl = document.getElementById('activeStationLabel');
  if (lbl) lbl.textContent = `${sec.channel} (${sec.freq} MHz)`;

  const sel = document.getElementById('stationSelect');
  if (sel) sel.value = sec.mount;

  renderFlightBlocks();
  updateTalkingFlightPanel();
  updateVoiceIndicatorUI(state.voiceActive);

  if (autoTune && state.isPlaying) {
    AUDIO.play(state.activeMount);
  }
}

// ── 9. Satellietkaart (Leaflet + PDOK 25cm Luchtfoto / Esri) ─────────────────
function setPreferredMapLayerForAirport(icao) {
  if (!state.map || !state.mapLayers.pdok || !state.mapLayers.esri) return;
  const isNl = icao.startsWith('EH');
  const btnPdok = document.getElementById('btnLayerPdok');
  const btnEsri = document.getElementById('btnLayerEsri');
  if (isNl) {
    if (state.map.hasLayer(state.mapLayers.esri)) state.map.removeLayer(state.mapLayers.esri);
    if (!state.map.hasLayer(state.mapLayers.pdok)) state.mapLayers.pdok.addTo(state.map);
    if (btnPdok) btnPdok.classList.add('active');
    if (btnEsri) btnEsri.classList.remove('active');
  } else {
    if (state.map.hasLayer(state.mapLayers.pdok)) state.map.removeLayer(state.mapLayers.pdok);
    if (!state.map.hasLayer(state.mapLayers.esri)) state.mapLayers.esri.addTo(state.map);
    if (btnEsri) btnEsri.classList.add('active');
    if (btnPdok) btnPdok.classList.remove('active');
  }
}

function drawAirportRunwaysAndApproaches() {
  if (!state.map || typeof L === 'undefined') return;
  for (const layer of state.approachLayers) state.map.removeLayer(layer);
  state.approachLayers = [];
  if (!state.showApproaches) return;

  const proc = AIRPORT_PROCEDURES[state.airportKey];
  if (!proc) return;

  for (const rwy of proc.runways) {
    // 1. Verlengde ILS Aanvlieglijnen (18 km aan beide kanten)
    const extA = offsetLatLon(rwy.a[0], rwy.a[1], 18, rwy.hdgA);
    const extB = offsetLatLon(rwy.b[0], rwy.b[1], 18, rwy.hdgB);
    const ilsLineA = L.polyline([extA, rwy.a], {
      color: '#10b981', weight: 2, dashArray: '6, 6', opacity: 0.85
    }).addTo(state.map);
    const ilsLineB = L.polyline([rwy.b, extB], {
      color: '#10b981', weight: 2, dashArray: '6, 6', opacity: 0.85
    }).addTo(state.map);
    ilsLineA.bindTooltip(`🛬 Aanvliegroute ${rwy.name} · ${rwy.ils}`);
    ilsLineB.bindTooltip(`🛬 Aanvliegroute ${rwy.name} · ${rwy.ils}`);
    state.approachLayers.push(ilsLineA, ilsLineB);

    // 2. Werkelijke Start- / Landingsbaan
    const rwyLine = L.polyline([rwy.a, rwy.b], {
      color: '#ffc917', weight: 5, opacity: 0.95
    }).addTo(state.map);
    rwyLine.bindTooltip(`🛫 ${rwy.name} · ${rwy.ils}`);
    state.approachLayers.push(rwyLine);
  }

  // 3. Officiële STAR Aanvliegroutes / IAF Waypoints
  for (const st of proc.stars) {
    const feeder = L.polyline([st.pos, st.target], {
      color: '#38bdf8', weight: 2, dashArray: '4, 7', opacity: 0.75
    }).addTo(state.map);
    const wp = L.circleMarker(st.pos, {
      radius: 5.5, color: '#38bdf8', weight: 2, fillColor: '#090e1a', fillOpacity: 0.95
    }).addTo(state.map);
    wp.bindTooltip(`${st.code} — ${st.label}`, { permanent: true, direction: 'top', opacity: 0.88 });
    state.approachLayers.push(feeder, wp);
  }
}

function initMapIfNeeded() {
  if (state.map || typeof L === 'undefined') return;
  const ap = AIRPORTS[state.airportKey];
  state.map = L.map('leafletMap').setView([ap.lat, ap.lon], 10);

  state.mapLayers.pdok = L.tileLayer(
    'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_orthoHR/EPSG:3857/{z}/{x}/{y}.jpeg',
    { maxZoom: 19, attribution: 'PDOK 25cm Luchtfoto Actueel' }
  );

  state.mapLayers.esri = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { maxZoom: 18, attribution: 'Esri World Imagery' }
  );

  setPreferredMapLayerForAirport(ap.icao);
  drawAirportRunwaysAndApproaches();
  updateMapMarkers();
}

function updateMapMarkers() {
  if (!state.map || typeof L === 'undefined') return;
  for (const m of state.mapMarkers) state.map.removeLayer(m);
  state.mapMarkers = [];

  const activeFlight = getActiveCommunicatingFlight();
  const activeId = activeFlight ? activeFlight.id : null;
  const mapList = [...state.flights];
  if (state.followFlightData && !mapList.some(x => x.id === state.followFlightData.id)) {
    mapList.push(state.followFlightData);
  }

  for (const f of mapList) {
    const isTarget = Boolean(activeId && f.id === activeId);
    const isTalking = state.voiceActive && isTarget;
    const baseColor = f.phase.key === 'landing' ? '#10b981' : (f.phase.key === 'takeoff' ? '#f59e0b' : '#a855f7');
    const marker = L.circleMarker([f.lat, f.lon], {
      radius: isTalking ? 10 : (isTarget ? 8.5 : 7),
      color: isTalking ? '#ef4444' : (isTarget ? '#38bdf8' : '#ffffff'),
      weight: isTalking ? 3 : 1.5,
      fillColor: isTalking ? '#ef4444' : baseColor,
      fillOpacity: 0.92
    }).addTo(state.map);

    marker.bindTooltip(`${f.callsign} (${f.aircraftType}) · ${f.altMeters}m`, { direction: 'top' });
    marker.on('click', () => {
      selectSector(f.sector, false);
      state.lockedFlightId = f.id;
      activateFlightSwitchRed(f, true);
    });
    state.mapMarkers.push(marker);
  }
}

// ── 10. Versie Controle & Directe Cache Verversing ───────────────────────────
async function checkVersion(forceReloadIfClicked = false) {
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      const verStr = `v${data.version}`;
      const b1 = document.getElementById('versionBadgeText');
      const b2 = document.getElementById('mobileVersionText');
      const hb = document.getElementById('helpVersionBadge');
      if (b1) b1.textContent = verStr;
      if (b2) b2.textContent = `${verStr}`;
      if (hb) hb.textContent = `${verStr} Build ${data.build}`;

      if (data.version !== APP_VERSION && !forceReloadIfClicked) {
        const banner = document.getElementById('updateBanner');
        const bv = document.getElementById('bannerVersionNum');
        if (bv) bv.textContent = verStr;
        if (banner) banner.classList.add('visible');
      }
    }
  } catch (e) {}

  if (forceReloadIfClicked) {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        for (const k of keys) await caches.delete(k);
      }
    } catch (e) {}
    window.location.replace(`./?t=${Date.now()}`);
  }
}

// ── 11. Initialisatie & Event Listeners ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  AUDIO.init();
  selectAirport('EHAM');

  // Klok
  setInterval(() => {
    const el = document.getElementById('liveClockDisp');
    if (el) el.textContent = `${new Date().toLocaleTimeString('nl-NL')} CET`;
  }, 1000);

  // Live ADS-B Polling (elke 8 seconden)
  setInterval(() => {
    if (!document.hidden) fetchLiveAdsb();
  }, 8000);

  // Sidebar & Mobiele Drawer
  const sidebar = document.getElementById('appSidebarLeft');
  const backdrop = document.getElementById('sidebarBackdrop');
  const closeDrawer = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
  };
  document.getElementById('btnOpenSidebar').addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.add('active');
  });
  document.getElementById('btnCloseSidebar').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Vliegveld Dropdown
  document.getElementById('airportSelect').addEventListener('change', (e) => {
    selectAirport(e.target.value);
    closeDrawer();
  });
  document.getElementById('btnRefreshRadar').addEventListener('click', fetchLiveAdsb);

  // Frequentie Dropdown
  document.getElementById('stationSelect').addEventListener('change', (e) => {
    const opt = e.target.selectedOptions[0];
    state.activeMount = e.target.value;
    state.activeFreq = opt ? (opt.dataset.freq || '118.100') : '118.100';
    state.activeChannelLabel = opt ? opt.textContent : e.target.value;
    document.getElementById('activeStationLabel').textContent = `${state.activeChannelLabel}`;
    if (state.isPlaying) AUDIO.play(state.activeMount);
  });

  // 5 Vierkante Sector Blokken
  document.querySelectorAll('.sector-block').forEach(btn => {
    btn.addEventListener('click', () => selectSector(btn.dataset.sector, true));
  });

  // Navigatie Tabs (Blokken / Kaart / Opnames)
  document.querySelectorAll('.sidebar-tab-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-tab-btn[data-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const v = btn.dataset.view;
      document.getElementById('viewBlocks').classList.toggle('active', v === 'blocks');
      document.getElementById('viewMap').classList.toggle('active', v === 'map');
      document.getElementById('viewRecordings').classList.toggle('active', v === 'recordings');

      if (v === 'map') {
        initMapIfNeeded();
        setTimeout(() => { if (state.map) state.map.invalidateSize(); }, 150);
      }
      closeDrawer();
    });
  });

  // Kaartlagen & Aanvliegroutes toggle
  const btnToggleApp = document.getElementById('btnToggleApproaches');
  if (btnToggleApp) {
    btnToggleApp.addEventListener('click', () => {
      state.showApproaches = !state.showApproaches;
      btnToggleApp.classList.toggle('active', state.showApproaches);
      drawAirportRunwaysAndApproaches();
    });
  }
  document.getElementById('btnLayerPdok').addEventListener('click', (e) => {
    if (!state.map) return;
    state.map.removeLayer(state.mapLayers.esri);
    state.mapLayers.pdok.addTo(state.map);
    e.target.classList.add('active');
    document.getElementById('btnLayerEsri').classList.remove('active');
  });
  document.getElementById('btnLayerEsri').addEventListener('click', (e) => {
    if (!state.map) return;
    state.map.removeLayer(state.mapLayers.pdok);
    state.mapLayers.esri.addTo(state.map);
    e.target.classList.add('active');
    document.getElementById('btnLayerPdok').classList.remove('active');
  });

  // Play & Mute Knoppen
  document.getElementById('btnMainPlay').addEventListener('click', () => AUDIO.toggle());
  document.getElementById('btnSidebarMute').addEventListener('click', () => AUDIO.toggle());

  // Opname Knoppen (WAV & MP3)
  document.getElementById('btnRecWav').addEventListener('click', () => RECORDER.start('wav'));
  document.getElementById('btnRecMp3').addEventListener('click', () => RECORDER.start('mp3'));
  document.getElementById('btnRecStop').addEventListener('click', () => RECORDER.stop());
  document.getElementById('btnClearLog').addEventListener('click', () => {
    document.getElementById('voiceLogBox').innerHTML = '';
  });

  // Help Modal & Versie Knoppen
  const helpModal = document.getElementById('helpModal');
  document.getElementById('btnOpenHelp').addEventListener('click', () => {
    helpModal.classList.add('open');
    closeDrawer();
  });
  document.getElementById('btnCloseHelp').addEventListener('click', () => helpModal.classList.remove('open'));
  helpModal.addEventListener('click', (e) => {
    if (e.target === helpModal) helpModal.classList.remove('open');
  });

  document.getElementById('appVersionBadge').addEventListener('click', () => checkVersion(true));
  document.getElementById('btnMobileVersion').addEventListener('click', () => checkVersion(true));
  document.getElementById('btnReloadUpdate').addEventListener('click', () => checkVersion(true));
  document.getElementById('btnDismissUpdate').addEventListener('click', () => {
    document.getElementById('updateBanner').classList.remove('visible');
  });

  checkVersion(false);
});
