import { createWidget, widget, align, text_style, prop, show_level, edit_type } from '@zos/ui'
import { getLanguage } from '@zos/settings'
import * as sensor from '@zos/sensor'

// ─── Configuración base (Amazfit Active Max 480x480 · Zepp OS 5 / 6.5 · API 4.2) ──
const SCREEN = 480
const CX = 240
const CY = 240
const DEG2RAD = Math.PI / 180
const RAD2DEG = 180 / Math.PI

const LVL_NORMAL = show_level.ONLY_NORMAL
const LVL_AOD = show_level.ONAL_AOD
const LVL_BOTH = show_level.ONLY_NORMAL | show_level.ONAL_AOD

// ─── Constantes astronómicas J2000 (sincronizadas con las 8 órbitas de bg_dial.png) ──
const PLANETS = [
  { key: 'mercury', days: 88,   years: null, img: 'planets/mercury.png', imgW: 16, imgH: 16, vis: 7,  aodR: 3, aodCol: 0x9c9288, a: 37,  eVis: 0.14,  L0: 252.25, n: 4.09233445, e: 0.2056, w: 77.46  },
  { key: 'venus',   days: 225,  years: null, img: 'planets/venus.png',   imgW: 20, imgH: 20, vis: 9,  aodR: 4, aodCol: 0xbea880, a: 53,  eVis: 0.02,  L0: 181.98, n: 1.60213034, e: 0.0068, w: 131.53 },
  { key: 'earth',   days: 365,  years: null, img: 'planets/earth.png',   imgW: 26, imgH: 26, vis: 11, aodR: 4, aodCol: 0x4c8ed0, a: 70,  eVis: 0.03,  L0: 100.46, n: 0.98560911, e: 0.0167, w: 102.94 },
  { key: 'mars',    days: 687,  years: null, img: 'planets/mars.png',    imgW: 18, imgH: 18, vis: 8,  aodR: 3, aodCol: 0xb65838, a: 88,  eVis: 0.08,  L0: 355.45, n: 0.52403295, e: 0.0934, w: 336.04 },
  { key: 'jupiter', days: null, years: 11.9, img: 'planets/jupiter.png', imgW: 36, imgH: 36, vis: 15, aodR: 5, aodCol: 0xb89470, a: 109, eVis: 0.04,  L0: 34.40,  n: 0.08309121, e: 0.0489, w: 14.75  },
  { key: 'saturn',  days: null, years: 29.5, img: 'planets/saturn.png',  imgW: 60, imgH: 36, vis: 13, aodR: 5, aodCol: 0xc2aa7c, a: 131, eVis: 0.045, L0: 49.94,  n: 0.03345965, e: 0.0565, w: 92.43  },
  { key: 'uranus',  days: null, years: 84,   img: 'planets/uranus.png',  imgW: 24, imgH: 24, vis: 11, aodR: 4, aodCol: 0x60b0be, a: 152, eVis: 0.035, L0: 313.23, n: 0.01172834, e: 0.0457, w: 170.96 },
  { key: 'neptune', days: null, years: 165,  img: 'planets/neptune.png', imgW: 24, imgH: 24, vis: 11, aodR: 4, aodCol: 0x446ece, a: 170, eVis: 0.015, L0: 304.88, n: 0.00598103, e: 0.0113, w: 44.97  }
]

// ─── Internacionalización (adaptación automática al idioma del móvil/reloj) ──
const LOCALES = {
  en: {
    ring: 'en', dayU: 'd', yearU: 'y', steps: 'STEPS', bpm: 'BPM', kcal: 'KCAL',
    week: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
    mon:  ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
    planets: ['MERCURY', 'VENUS', 'EARTH', 'MARS', 'JUPITER', 'SATURN', 'URANUS', 'NEPTUNE']
  },
  es: {
    ring: 'es', dayU: 'd', yearU: 'a', steps: 'PASOS', bpm: 'BPM', kcal: 'KCAL',
    week: ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'],
    mon:  ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
    planets: ['MERCURIO', 'VENUS', 'TIERRA', 'MARTE', 'JÚPITER', 'SATURNO', 'URANO', 'NEPTUNO']
  },
  fr: {
    ring: 'fr', dayU: 'j', yearU: 'a', steps: 'PAS', bpm: 'BPM', kcal: 'KCAL',
    week: ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'],
    mon:  ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUI', 'JUL', 'AOÛ', 'SEP', 'OCT', 'NOV', 'DÉC'],
    planets: ['MERCURE', 'VÉNUS', 'TERRE', 'MARS', 'JUPITER', 'SATURNE', 'URANUS', 'NEPTUNE']
  },
  de: {
    ring: 'de', dayU: 'T', yearU: 'J', steps: 'SCHR.', bpm: 'BPM', kcal: 'KCAL',
    week: ['SO', 'MO', 'DI', 'MI', 'DO', 'FR', 'SA'],
    mon:  ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'],
    planets: ['MERKUR', 'VENUS', 'ERDE', 'MARS', 'JUPITER', 'SATURN', 'URANUS', 'NEPTUN']
  },
  it: {
    ring: 'it', dayU: 'g', yearU: 'a', steps: 'PASSI', bpm: 'BPM', kcal: 'KCAL',
    week: ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'],
    mon:  ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'],
    planets: ['MERCURIO', 'VENERE', 'TERRA', 'MARTE', 'GIOVE', 'SATURNO', 'URANO', 'NETTUNO']
  },
  pt: {
    ring: 'pt', dayU: 'd', yearU: 'a', steps: 'PASSOS', bpm: 'BPM', kcal: 'KCAL',
    week: ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'],
    mon:  ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
    planets: ['MERCÚRIO', 'VÊNUS', 'TERRA', 'MARTE', 'JÚPITER', 'SATURNO', 'URANO', 'NETUNO']
  },
  nl: {
    ring: 'nl', dayU: 'd', yearU: 'j', steps: 'STAP.', bpm: 'BPM', kcal: 'KCAL',
    week: ['ZO', 'MA', 'DI', 'WO', 'DO', 'VR', 'ZA'],
    mon:  ['JAN', 'FEB', 'MRT', 'APR', 'MEI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEC'],
    planets: ['MERCURIUS', 'VENUS', 'AARDE', 'MARS', 'JUPITER', 'SATURNUS', 'URANUS', 'NEPTUNUS']
  },
  ca: {
    ring: 'ca', dayU: 'd', yearU: 'a', steps: 'PASSES', bpm: 'BPM', kcal: 'KCAL',
    week: ['DG', 'DL', 'DT', 'DC', 'DJ', 'DV', 'DS'],
    mon:  ['GEN', 'FEB', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OCT', 'NOV', 'DES'],
    planets: ['MERCURI', 'VENUS', 'TERRA', 'MART', 'JÚPITER', 'SATURN', 'URÀ', 'NEPTÚ']
  },
  pl: {
    ring: 'en', dayU: 'd', yearU: 'l', steps: 'KROKI', bpm: 'BPM', kcal: 'KCAL',
    week: ['NDZ', 'PON', 'WT', 'ŚR', 'CZW', 'PT', 'SOB'],
    mon:  ['STY', 'LUT', 'MAR', 'KWI', 'MAJ', 'CZE', 'LIP', 'SIE', 'WRZ', 'PAŹ', 'LIS', 'GRU'],
    planets: ['MERKURY', 'WENUS', 'ZIEMIA', 'MARS', 'JOWISZ', 'SATURN', 'URAN', 'NEPTUN']
  },
  tr: {
    ring: 'en', dayU: 'g', yearU: 'y', steps: 'ADIM', bpm: 'BPM', kcal: 'KCAL',
    week: ['PAZ', 'PZT', 'SAL', 'ÇAR', 'PER', 'CUM', 'CMT'],
    mon:  ['OCA', 'ŞUB', 'MAR', 'NİS', 'MAY', 'HAZ', 'TEM', 'AĞU', 'EYL', 'EKİ', 'KAS', 'ARA'],
    planets: ['MERKÜR', 'VENÜS', 'DÜNYA', 'MARS', 'JÜPİTER', 'SATÜRN', 'URANÜS', 'NEPTÜN']
  },
  ru: {
    ring: 'en', dayU: 'd', yearU: 'y', steps: 'STEPS', bpm: 'BPM', kcal: 'KCAL',
    week: ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'],
    mon:  ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'],
    planets: ['МЕРКУРИЙ', 'ВЕНЕРА', 'ЗЕМЛЯ', 'МАРС', 'ЮПИТЕР', 'САТУРН', 'УРАН', 'НЕПТУН']
  },
  zh: {
    ring: 'en', dayU: 'd', yearU: 'y', steps: 'STEPS', bpm: 'BPM', kcal: 'KCAL',
    week: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    mon:  ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    planets: ['水星', '金星', '地球', '火星', '木星', '土星', '天王星', '海王星']
  },
  ja: {
    ring: 'en', dayU: 'd', yearU: 'y', steps: 'STEPS', bpm: 'BPM', kcal: 'KCAL',
    week: ['日', '月', '火', '水', '木', '金', '土'],
    mon:  ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    planets: ['水星', '金星', '地球', '火星', '木星', '土星', '天王星', '海王星']
  },
  ko: {
    ring: 'en', dayU: 'd', yearU: 'y', steps: 'STEPS', bpm: 'BPM', kcal: 'KCAL',
    week: ['일', '월', '화', '수', '목', '금', '토'],
    mon:  ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
    planets: ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성']
  }
}

function detectLocale() {
  let code = 2
  try { code = getLanguage() } catch (e) { code = 2 }
  const map = {
    0: 'zh', 1: 'zh', 2: 'en', 3: 'es', 4: 'ru', 5: 'ko', 6: 'fr',
    7: 'de', 9: 'pl', 10: 'it', 11: 'ja', 15: 'pt', 16: 'nl', 17: 'tr',
    20: 'pt', 25: 'ca'
  }
  return LOCALES[map[code] || 'en']
}

// ─── Posiciones y orientaciones exactas de los 4 indicadores curvos (como el original) ──
// Left 9h: 85% ⚡ (vertical subiendo) | Right 3h: 🚶 10,248 STEPS (vertical bajando)
// Bottom-Left 7:30: ♥ 72 BPM (curva abajo-izq) | Bottom-Right 4:30: 18°C ☁ (curva abajo-der)
const SLOT_CONFIGS = [
  {
    id: 101, name: 'left', defaultKey: 'BATTERY',
    centerDeg: 180, radius: 179, bottomMode: false, iconSide: 'end', maxChars: 11,
    editBox: { x: 24, y: 196, w: 88, h: 88 }
  },
  {
    id: 102, name: 'right', defaultKey: 'STEP',
    centerDeg: 0, radius: 179, bottomMode: false, iconSide: 'start', maxChars: 14,
    editBox: { x: 368, y: 196, w: 88, h: 88 }
  },
  {
    id: 103, name: 'bottomLeft', defaultKey: 'HEART',
    centerDeg: 225, radius: 179, bottomMode: true, iconSide: 'start', maxChars: 11,
    editBox: { x: 74, y: 318, w: 88, h: 88 }
  },
  {
    id: 104, name: 'bottomRight', defaultKey: 'WEATHER',
    centerDeg: 315, radius: 179, bottomMode: true, iconSide: 'end', maxChars: 11,
    editBox: { x: 318, y: 318, w: 88, h: 88 }
  }
]

// Todas las opciones de indicadores soportadas por Zepp OS
const EDIT_TYPE_CATALOG = [
  { key: 'BATTERY',         icon: 'battery',   preview: 'edit/p_battery.png'   },
  { key: 'STEP',            icon: 'steps',     preview: 'edit/p_steps.png'     },
  { key: 'HEART',           icon: 'heart',     preview: 'edit/p_heart.png'     },
  { key: 'WEATHER',         icon: 'weather',   preview: 'edit/p_weather.png'   },
  { key: 'TEMPERATURE',     icon: 'weather',   preview: 'edit/p_weather.png'   },
  { key: 'WEATHER_CURRENT', icon: 'weather',   preview: 'edit/p_weather.png'   },
  { key: 'WEATHER_HIGH',    icon: 'weather',   preview: 'edit/p_weather.png'   },
  { key: 'WEATHER_LOW',     icon: 'weather',   preview: 'edit/p_weather.png'   },
  { key: 'CAL',             icon: 'cal',       preview: 'edit/p_cal.png'       },
  { key: 'DISTANCE',        icon: 'distance',  preview: 'edit/p_distance.png'  },
  { key: 'PAI_DAILY',       icon: 'pai',       preview: 'edit/p_pai.png'       },
  { key: 'PAI_WEEKLY',      icon: 'pai',       preview: 'edit/p_pai.png'       },
  { key: 'STAND',           icon: 'stand',     preview: 'edit/p_stand.png'     },
  { key: 'STRESS',          icon: 'stress',    preview: 'edit/p_stress.png'    },
  { key: 'SPO2',            icon: 'spo2',      preview: 'edit/p_spo2.png'      },
  { key: 'SLEEP',           icon: 'sleep',     preview: 'edit/p_sleep.png'     },
  { key: 'FAT_BURN',        icon: 'cal',       preview: 'edit/p_cal.png'       },
  { key: 'ALTIMETER',       icon: 'pressure',  preview: 'edit/p_pressure.png'  },
  { key: 'ALTITUDE',        icon: 'altitude',  preview: 'edit/p_altitude.png'  },
  { key: 'HUMIDITY',        icon: 'humidity',  preview: 'edit/p_humidity.png'  },
  { key: 'UVI',             icon: 'uvi',       preview: 'edit/p_uvi.png'       },
  { key: 'WIND',            icon: 'wind',      preview: 'edit/p_wind.png'      },
  { key: 'SUN_RISE',        icon: 'sunrise',   preview: 'edit/p_sunrise.png'   },
  { key: 'SUN_SET',         icon: 'sunset',    preview: 'edit/p_sunset.png'    },
  { key: 'MOON',            icon: 'moon',      preview: 'edit/p_moon.png'      },
  { key: 'BODY_TEMP',       icon: 'body_temp', preview: 'edit/p_body_temp.png' },
  { key: 'DATE',            icon: 'date',      preview: 'edit/p_date.png'      },
  { key: 'WEEK',            icon: 'date',      preview: 'edit/p_date.png'      }
]

const GLYPH_FILE = {
  '%': 'pct', '°': 'deg', ',': 'comma', '.': 'dot', ':': 'colon', '-': 'dash', '/': 'slash', '+': 'plus'
}
const ACCENT_MAP = {
  'Á': 'A', 'À': 'A', 'Ä': 'A', 'Â': 'A', 'Ã': 'A',
  'É': 'E', 'È': 'E', 'Ë': 'E', 'Ê': 'E',
  'Í': 'I', 'Ì': 'I', 'Ï': 'I', 'Î': 'I',
  'Ó': 'O', 'Ò': 'O', 'Ö': 'O', 'Ô': 'O', 'Õ': 'O',
  'Ú': 'U', 'Ù': 'U', 'Ü': 'U', 'Û': 'U',
  'Ñ': 'N', 'Ç': 'C', 'Ş': 'S', 'Ğ': 'G', 'Ł': 'L', 'Ś': 'S', 'Ź': 'Z', 'Ż': 'Z'
}

const POINTER_W = 16
const POINTER_H = 223
const LABEL_W = 68
const NAME_H = 12
const PERIOD_H = 11

// ─── Utilidades ──────────────────────────────────────────────────────────────
function normDeg(deg) { return ((deg % 360) + 360) % 360 }
function pad2(n) { return n < 10 ? '0' + n : '' + n }
function formatThousands(num) { return String(Math.round(num || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }
function isLeapYear(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 }
function daysSinceJ2000(y, m, d, h, min) {
  return (Date.UTC(y, m - 1, d, h, min, 0) - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000
}
function getDayOfYear(y, m, d) {
  return Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000)
}
function calcTrueLongitude(p, d) {
  const L = normDeg(p.L0 + p.n * d)
  const M = normDeg(L - p.w) * DEG2RAD
  const e = p.e
  const eqCenter = (2 * e - (e * e * e) / 4) * Math.sin(M) + 1.25 * e * e * Math.sin(2 * M)
  return normDeg(L + eqCenter * RAD2DEG)
}
function calcPlanetXY(p, nuDeg) {
  const a = p.a
  const d = a * p.eVis
  const phi = (nuDeg - p.w) * DEG2RAD
  const sinPhi = Math.sin(phi)
  const r = -d * Math.cos(phi) + Math.sqrt(Math.max(0, a * a - d * d * sinPhi * sinPhi))
  const rad = -nuDeg * DEG2RAD
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) }
}
function calcLabelPos(p, pos) {
  const gap = p.vis + 3
  const blockH = NAME_H + PERIOD_H
  let lx = pos.x
  let ly = pos.y + gap
  if (pos.y + gap + blockH > CY + 158) ly = pos.y - gap - blockH
  if (ly < CY - 82 && Math.abs(pos.x - CX) < 76) {
    ly = pos.y - blockH / 2
    lx = pos.x + (pos.x >= CX ? 1 : -1) * (p.imgW / 2 + LABEL_W / 2)
  }
  lx = Math.max(CX - 156 + LABEL_W / 2, Math.min(CX + 156 - LABEL_W / 2, lx))
  return { x: lx - LABEL_W / 2, y: ly }
}
function charToGlyph(ch) {
  const u = ACCENT_MAP[ch.toUpperCase()] || ch.toUpperCase()
  if ((u >= '0' && u <= '9') || (u >= 'A' && u <= 'Z')) return 'glyphs/' + u + '.png'
  if (GLYPH_FILE[u]) return 'glyphs/' + GLYPH_FILE[u] + '.png'
  return null
}
function glyphAdvance(ch) {
  if (ch === ' ') return 6.5
  if (ch === ',' || ch === '.' || ch === ':' || ch === 'I' || ch === '1') return 6.5
  if (ch === '°') return 7.5
  if (ch === '%' || ch === 'W' || ch === 'M') return 11.5
  return 9.2
}

// ─── WatchFace ───────────────────────────────────────────────────────────────
WatchFace({
  state: {
    locale: null,
    showPlanetNames: true,
    time: null,
    sensors: {},
    slots: [],
    planetWidgets: [],
    aodPlanetWidgets: [],
    nameWidgets: [],
    periodWidgets: [],
    moonWidget: null,
    annualPointer: null,
    wTime: null,
    wDate: null,
    wTimeAod: null,
    wDateAod: null,
    lastPlanetKey: -1,
    lastAnnualDay: -1
  },

  build() {
    this.state.locale = detectLocale()
    this.state.time = new sensor.Time()

    // 1) Fondo AMOLED (AOD) + Fondo editable (parametrización: mostrar/ocultar nombres de planetas)
    this.drawBackgroundAndEditBg()

    // 2) Anillo localizado de meses + zodiaco (se adapta automáticamente al idioma del móvil)
    createWidget(widget.IMG, {
      x: 0, y: 0, w: SCREEN, h: SCREEN,
      src: 'rings/ring_' + this.state.locale.ring + '.png',
      show_level: LVL_NORMAL
    })

    // 3) Puntero rojo del calendario eclíptico anual
    this.drawAnnualPointer()

    // 4) Planetas 3D + Luna orbitando la Tierra + etiquetas opcionales
    this.drawPlanets()

    // 5) Hora y fecha digital superior (Normal + AOD)
    this.drawTopClock()

    // 6) 4 zonas editables (WATCHFACE_EDIT_GROUP) + indicadores curvos orientados como el original
    this.buildEditableSlots()

    // 7) Agujas Breguet nativas + Sol central 12 garras girando como segundero (como el reloj original)
    this.drawHandsAndRotatingSun()

    // 8) Primera carga y actualización eficiente
    this.refreshAll(true)
    try { this.state.time.onPerMinute(() => this.refreshAll(false)) } catch (e) {}
    this.bindActiveSensorListeners()
  },

  onDestroy() {
    Object.keys(this.state.sensors).forEach((k) => {
      const s = this.state.sensors[k]
      if (!s) return
      try { if (s.offChange) s.offChange() } catch (e) {}
      try { if (s.offLastChange) s.offLastChange() } catch (e) {}
    })
  },

  // ── 1) Fondo AOD astronómico propio + Fondo editable (mostrar/ocultar nombres) ──
  drawBackgroundAndEditBg() {
    // Esfera AOD minimalista de bajo consumo AMOLED (órbitas excéntricas tenues + índices horarios sobre negro puro)
    createWidget(widget.IMG, {
      x: 0, y: 0, w: SCREEN, h: SCREEN,
      src: 'bg_aod.png',
      show_level: LVL_AOD
    })

    let showNames = true
    try {
      const editBg = createWidget(widget.WATCHFACE_EDIT_BG, {
        edit_id: 100,
        x: 0,
        y: 0,
        bg_config: [
          { id: 1, preview: 'edit/bg_names_on.png',  path: 'bg_dial.png' },
          { id: 2, preview: 'edit/bg_names_off.png', path: 'bg_dial.png' }
        ],
        count: 2,
        default_id: 1,
        fg: 'edit/fg_mask.png',
        tips_x: 160,
        tips_y: 422,
        tips_bg: 'edit/tips_bg.png',
        show_level: LVL_NORMAL
      })
      const sel = editBg.getProperty(prop.CURRENT_SELECT)
      if (sel === 2) showNames = false
    } catch (e) {
      createWidget(widget.IMG, {
        x: 0, y: 0, w: SCREEN, h: SCREEN,
        src: 'bg_dial.png',
        show_level: LVL_NORMAL
      })
    }
    this.state.showPlanetNames = showNames
  },

  // ── 3) Puntero rojo eclíptico anual ──
  drawAnnualPointer() {
    this.state.annualPointer = createWidget(widget.IMG, {
      x: 0, y: 0, w: SCREEN, h: SCREEN,
      pos_x: Math.round(CX - POINTER_W / 2),
      pos_y: Math.round(CY - POINTER_H),
      center_x: CX,
      center_y: CY,
      angle: 0,
      src: 'hands/annual_pointer.png',
      show_level: LVL_NORMAL
    })
  },

  // ── 4) Planetas + Luna + etiquetas (según parametrización) ──
  drawPlanets() {
    const loc = this.state.locale
    this.state.planetWidgets = PLANETS.map((p) =>
      createWidget(widget.IMG, {
        x: Math.round(CX - p.imgW / 2),
        y: Math.round(CY - p.imgH / 2),
        w: p.imgW,
        h: p.imgH,
        src: p.img,
        show_level: LVL_NORMAL
      })
    )

    // Marcadores planetarios tenues en tiempo real para el modo AOD (bajo consumo AMOLED)
    this.state.aodPlanetWidgets = PLANETS.map((p) => {
      if (p.key === 'saturn') {
        return createWidget(widget.IMG, {
          x: CX - 13, y: CY - 7, w: 26, h: 14,
          src: 'planets/saturn_aod.png',
          show_level: LVL_AOD
        })
      }
      return createWidget(widget.CIRCLE, {
        center_x: CX,
        center_y: CY,
        radius: p.aodR,
        color: p.aodCol,
        show_level: LVL_AOD
      })
    })

    this.state.moonWidget = createWidget(widget.IMG, {
      x: CX - 4, y: CY - 4, w: 9, h: 9,
      src: 'planets/moon.png',
      show_level: LVL_NORMAL
    })

    if (!this.state.showPlanetNames) return

    PLANETS.forEach((p, idx) => {
      const periodText = p.days !== null ? (p.days + loc.dayU) : (p.years + loc.yearU)
      this.state.nameWidgets.push(createWidget(widget.TEXT, {
        x: 0, y: 0, w: LABEL_W, h: NAME_H,
        text: loc.planets[idx],
        color: 0xeef4ff,
        text_size: 10,
        align_h: align.CENTER_H,
        align_v: align.CENTER_V,
        text_style: text_style.NONE,
        show_level: LVL_NORMAL
      }))
      this.state.periodWidgets.push(createWidget(widget.TEXT, {
        x: 0, y: 0, w: LABEL_W, h: PERIOD_H,
        text: periodText,
        color: 0x9fb6dc,
        text_size: 9,
        align_h: align.CENTER_H,
        align_v: align.CENTER_V,
        text_style: text_style.NONE,
        show_level: LVL_NORMAL
      }))
    })
  },

  // ── 5) Hora y fecha digital superior (brillante en Normal, atenuada en AOD) ──
  drawTopClock() {
    this.state.wTime = createWidget(widget.TEXT, {
      x: 168, y: 78, w: 144, h: 36,
      text: '00:00',
      color: 0xf4f8ff,
      text_size: 31,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      show_level: LVL_NORMAL
    })
    this.state.wDate = createWidget(widget.TEXT, {
      x: 168, y: 113, w: 144, h: 18,
      text: '',
      color: 0xc5d5f0,
      text_size: 12,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      show_level: LVL_NORMAL
    })
    this.state.wTimeAod = createWidget(widget.TEXT, {
      x: 168, y: 78, w: 144, h: 36,
      text: '00:00',
      color: 0xa8c0e4,
      text_size: 31,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      show_level: LVL_AOD
    })
    this.state.wDateAod = createWidget(widget.TEXT, {
      x: 168, y: 113, w: 144, h: 18,
      text: '',
      color: 0x7088ac,
      text_size: 12,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      show_level: LVL_AOD
    })
  },

  // ── 6) 4 zonas parametrizables con TODAS las opciones del sistema operativo ──
  buildEditableSlots() {
    const optionalTypes = []
    const typeToKey = {}

    if (edit_type) {
      EDIT_TYPE_CATALOG.forEach((item) => {
        const val = edit_type[item.key]
        if (typeof val === 'number' && !typeToKey[val]) {
          typeToKey[val] = item.key
          optionalTypes.push({ type: val, preview: item.preview })
        }
      })
    }

    SLOT_CONFIGS.forEach((cfg) => {
      let activeKey = cfg.defaultKey

      if (optionalTypes.length > 0 && edit_type && typeof edit_type[cfg.defaultKey] === 'number') {
        try {
          const eg = createWidget(widget.WATCHFACE_EDIT_GROUP, {
            edit_id: cfg.id,
            x: cfg.editBox.x,
            y: cfg.editBox.y,
            w: cfg.editBox.w,
            h: cfg.editBox.h,
            select_image: 'edit/select.png',
            un_select_image: 'edit/unselect.png',
            default_type: edit_type[cfg.defaultKey],
            optional_types: optionalTypes,
            count: optionalTypes.length,
            tips_BG: 'edit/tips_bg.png',
            tips_x: 160,
            tips_y: 422,
            tips_width: 160,
            tips_margin: 8
          })
          const cur = eg.getProperty(prop.CURRENT_TYPE)
          if (typeof cur === 'number' && typeToKey[cur]) {
            activeKey = typeToKey[cur]
          }
        } catch (e) {
          activeKey = cfg.defaultKey
        }
      }

      // Crea los sprites rotados del indicador curvo (1 icono + N glifos de texto)
      const iconWidget = createWidget(widget.IMG, {
        x: 0, y: 0, w: 24, h: 24,
        pos_x: 0, pos_y: 0, center_x: 12, center_y: 12, angle: 0,
        src: 'icons/' + this.getIconForKey(activeKey) + '.png',
        show_level: LVL_NORMAL
      })
      const glyphWidgets = []
      for (let i = 0; i < cfg.maxChars; i++) {
        const gw = createWidget(widget.IMG, {
          x: -40, y: -40, w: 22, h: 22,
          pos_x: 0, pos_y: 0, center_x: 11, center_y: 11, angle: 0,
          src: 'glyphs/0.png',
          show_level: LVL_NORMAL
        })
        gw.setProperty(prop.VISIBLE, false)
        glyphWidgets.push(gw)
      }

      this.state.slots.push({ cfg, activeKey, iconWidget, glyphWidgets, lastText: '' })
      this.ensureSensorForKey(activeKey)
    })
  },

  getIconForKey(key) {
    const found = EDIT_TYPE_CATALOG.find((c) => c.key === key)
    return found ? found.icon : 'battery'
  },

  // Inicializa solo los sensores realmente elegidos en los 4 indicadores
  ensureSensorForKey(key) {
    const map = {
      BATTERY: 'Battery', STEP: 'Step', HEART: 'HeartRate',
      WEATHER: 'Weather', TEMPERATURE: 'Weather', WEATHER_CURRENT: 'Weather',
      WEATHER_HIGH: 'Weather', WEATHER_LOW: 'Weather', HUMIDITY: 'Weather',
      UVI: 'Weather', WIND: 'Weather', SUN_RISE: 'Weather', SUN_SET: 'Weather',
      CAL: 'Calorie', DISTANCE: 'Distance', PAI_DAILY: 'Pai', PAI_WEEKLY: 'Pai',
      STAND: 'Stand', STRESS: 'Stress', SPO2: 'BloodOxygen', SLEEP: 'Sleep',
      FAT_BURN: 'FatBurning', ALTIMETER: 'Barometer', ALTITUDE: 'Barometer',
      BODY_TEMP: 'BodyTemperature'
    }
    const clsName = map[key]
    if (!clsName || this.state.sensors[clsName] !== undefined) return
    try {
      this.state.sensors[clsName] = sensor[clsName] ? new sensor[clsName]() : null
    } catch (e) {
      this.state.sensors[clsName] = null
    }
  },

  bindActiveSensorListeners() {
    const refreshSlots = () => { try { this.updateAllSlots() } catch (e) {} }
    ['Battery', 'Step', 'Calorie', 'Distance', 'Stand', 'Stress', 'BloodOxygen', 'Barometer'].forEach((k) => {
      const s = this.state.sensors[k]
      try { if (s && s.onChange) s.onChange(refreshSlots) } catch (e) {}
    })
    const hr = this.state.sensors.HeartRate
    try { if (hr && hr.onLastChange) hr.onLastChange(refreshSlots) } catch (e) {}
  },

  // ── 7) Agujas Breguet + Sol central 12 garras (Normal giratorio + AOD calado de bajo consumo) ──
  drawHandsAndRotatingSun() {
    // Modo Normal: agujas Breguet en acero azulado
    createWidget(widget.TIME_POINTER, {
      hour_centerX: CX,
      hour_centerY: CY,
      hour_posX: 14,
      hour_posY: 134,
      hour_path: 'hands/hour.png',
      minute_centerX: CX,
      minute_centerY: CY,
      minute_posX: 12,
      minute_posY: 184,
      minute_path: 'hands/minute.png',
      show_level: LVL_NORMAL
    })

    // Modo Normal: Sol esculpido de 12 garras girando suavemente (1 vuelta/min = segundero central)
    createWidget(widget.TIME_POINTER, {
      second_centerX: CX,
      second_centerY: CY,
      second_posX: 38,
      second_posY: 38,
      second_path: 'sun.png',
      show_level: LVL_NORMAL
    })

    // Modo AOD: agujas Breguet caladas atenuadas (sin segundero para máximo ahorro AMOLED)
    createWidget(widget.TIME_POINTER, {
      hour_centerX: CX,
      hour_centerY: CY,
      hour_posX: 14,
      hour_posY: 134,
      hour_path: 'hands/hour_aod.png',
      minute_centerX: CX,
      minute_centerY: CY,
      minute_posX: 12,
      minute_posY: 184,
      minute_path: 'hands/minute_aod.png',
      show_level: LVL_AOD
    })

    // Modo AOD: Sol minimalista calado dorado estático sobre el pivote central
    createWidget(widget.IMG, {
      x: CX - 34, y: CY - 34, w: 68, h: 68,
      src: 'sun_aod.png',
      show_level: LVL_AOD
    })
  },

  // ── Actualizaciones ──
  refreshAll(force) {
    try { this.updatePlanets(force) } catch (e) {}
    try { this.updateAnnualPointer(force) } catch (e) {}
    try { this.updateTopClock() } catch (e) {}
    try { this.updateAllSlots() } catch (e) {}
  },

  updateTopClock() {
    const t = this.state.time
    const loc = this.state.locale
    const y = t.getFullYear()
    const mo = t.getMonth()
    const d = t.getDate()
    const wd = new Date(y, mo - 1, d).getDay()
    const timeStr = pad2(t.getHours()) + ':' + pad2(t.getMinutes())
    const dateStr = loc.week[wd] + ' ' + pad2(d) + ' ' + loc.mon[mo - 1]
    this.state.wTime.setProperty(prop.TEXT, timeStr)
    this.state.wDate.setProperty(prop.TEXT, dateStr)
    this.state.wTimeAod.setProperty(prop.TEXT, timeStr)
    this.state.wDateAod.setProperty(prop.TEXT, dateStr)
  },

  updatePlanets(force) {
    const t = this.state.time
    const y = t.getFullYear()
    const mo = t.getMonth()
    const d = t.getDate()
    const h = t.getHours()
    const min = t.getMinutes()

    const key = ((y * 100 + mo) * 100 + d) * 1000 + h * 10 + Math.floor(min / 10)
    if (!force && key === this.state.lastPlanetKey) return
    this.state.lastPlanetKey = key

    const jd = daysSinceJ2000(y, mo, d, h, min)
    let earth = { x: CX, y: CY }

    PLANETS.forEach((p, i) => {
      const pos = calcPlanetXY(p, calcTrueLongitude(p, jd))
      this.state.planetWidgets[i].setProperty(prop.MORE, {
        x: Math.round(pos.x - p.imgW / 2),
        y: Math.round(pos.y - p.imgH / 2),
        w: p.imgW,
        h: p.imgH
      })
      const aodW = this.state.aodPlanetWidgets[i]
      if (aodW) {
        if (p.key === 'saturn') {
          aodW.setProperty(prop.MORE, {
            x: Math.round(pos.x - 13),
            y: Math.round(pos.y - 7),
            w: 26,
            h: 14
          })
        } else {
          aodW.setProperty(prop.MORE, {
            center_x: Math.round(pos.x),
            center_y: Math.round(pos.y)
          })
        }
      }
      if (this.state.showPlanetNames && this.state.nameWidgets[i]) {
        const lp = calcLabelPos(p, pos)
        this.state.nameWidgets[i].setProperty(prop.MORE, {
          x: Math.round(lp.x), y: Math.round(lp.y), w: LABEL_W, h: NAME_H
        })
        this.state.periodWidgets[i].setProperty(prop.MORE, {
          x: Math.round(lp.x), y: Math.round(lp.y + NAME_H), w: LABEL_W, h: PERIOD_H
        })
      }
      if (p.key === 'earth') earth = pos
    })

    // Luna orbitando alrededor de la Tierra en tiempo real
    const moonRad = -normDeg(218.316 + 13.176396 * jd) * DEG2RAD
    const md = 16
    this.state.moonWidget.setProperty(prop.MORE, {
      x: Math.round(earth.x + md * Math.cos(moonRad) - 4),
      y: Math.round(earth.y + md * Math.sin(moonRad) - 4),
      w: 9,
      h: 9
    })
  },

  updateAnnualPointer(force) {
    const t = this.state.time
    const y = t.getFullYear()
    const mo = t.getMonth() // 1..12
    const d = t.getDate()   // 1..31
    const h = t.getHours()  // 0..23
    const key = ((y * 100 + mo) * 100 + d) * 10 + Math.floor(h / 4)
    if (!force && key === this.state.lastAnnualDay) return
    this.state.lastAnnualDay = key

    // Cada mes ocupa exactamente 30° en el anillo exterior:
    // MARZO = 345°..15° (centro 0°), ABRIL = 15°..45° (centro 30°), ..., DICIEMBRE = 255°..285° (centro 270°)
    const monthFromMarch = (mo + 9) % 12
    const daysInMonth = new Date(y, mo, 0).getDate()
    const progress = (d - 1 + h / 24) / daysInMonth
    const lon = normDeg(monthFromMarch * 30 - 15 + progress * 30)
    const angle = Math.round(normDeg(90 - lon))
    this.state.annualPointer.setProperty(prop.MORE, {
      x: 0, y: 0, w: SCREEN, h: SCREEN,
      pos_x: Math.round(CX - POINTER_W / 2),
      pos_y: Math.round(CY - POINTER_H),
      center_x: CX,
      center_y: CY,
      angle
    })
  },

  // ── Lectura de valores para cualquier opción del sistema operativo ──
  readMetricText(key) {
    const loc = this.state.locale
    const s = this.state.sensors
    const t = this.state.time
    try {
      switch (key) {
        case 'BATTERY': {
          const v = s.Battery ? s.Battery.getCurrent() : null
          return typeof v === 'number' ? (Math.max(0, Math.min(100, v)) + '%') : '--%'
        }
        case 'STEP': {
          const v = s.Step ? s.Step.getCurrent() : 0
          return formatThousands(v) + ' ' + loc.steps
        }
        case 'HEART': {
          const v = s.HeartRate && s.HeartRate.getLast ? s.HeartRate.getLast() : 0
          return (v > 0 ? v : '--') + ' ' + loc.bpm
        }
        case 'WEATHER':
        case 'TEMPERATURE':
        case 'WEATHER_CURRENT':
        case 'WEATHER_HIGH':
        case 'WEATHER_LOW': {
          const f = s.Weather && s.Weather.getForecast ? s.Weather.getForecast() : null
          const d0 = f && f.forecastData && f.forecastData.data ? f.forecastData.data[0] : null
          let temp = null
          if (key === 'WEATHER_LOW' && d0 && typeof d0.low === 'number') temp = d0.low
          else if (d0 && typeof d0.high === 'number') temp = d0.high
          return (temp !== null ? temp : '--') + '°C'
        }
        case 'CAL': {
          const v = s.Calorie ? s.Calorie.getCurrent() : 0
          return formatThousands(v) + ' ' + loc.kcal
        }
        case 'DISTANCE': {
          const m = s.Distance ? s.Distance.getCurrent() : 0
          return (m / 1000).toFixed(1) + ' KM'
        }
        case 'PAI_DAILY':
        case 'PAI_WEEKLY': {
          if (!s.Pai) return '-- PAI'
          const v = key === 'PAI_DAILY' && s.Pai.getToday ? s.Pai.getToday() : (s.Pai.getTotal ? s.Pai.getTotal() : 0)
          return Math.round(v || 0) + ' PAI'
        }
        case 'STAND': {
          const v = s.Stand ? s.Stand.getCurrent() : 0
          const tgt = s.Stand && s.Stand.getTarget ? s.Stand.getTarget() : 12
          return v + '/' + tgt + 'H'
        }
        case 'STRESS': {
          const cur = s.Stress ? s.Stress.getCurrent() : null
          const v = cur && typeof cur.value === 'number' ? cur.value : (typeof cur === 'number' ? cur : 0)
          return v > 0 ? ('STR ' + v) : '--'
        }
        case 'SPO2': {
          const cur = s.BloodOxygen ? s.BloodOxygen.getCurrent() : null
          const v = cur && typeof cur.value === 'number' ? cur.value : 0
          return (v > 0 ? v : '--') + '%'
        }
        case 'SLEEP': {
          const info = s.Sleep && s.Sleep.getInfo ? s.Sleep.getInfo() : null
          const mins = info && info.totalTime ? info.totalTime : 0
          if (!mins) return '--H'
          return Math.floor(mins / 60) + 'H' + pad2(mins % 60)
        }
        case 'FAT_BURN': {
          const v = s.FatBurning ? s.FatBurning.getCurrent() : 0
          return (v || 0) + ' MIN'
        }
        case 'ALTIMETER': {
          const v = s.Barometer && s.Barometer.getAirPressure ? s.Barometer.getAirPressure() : 0
          return v > 0 ? (Math.round(v) + ' HPA') : '-- HPA'
        }
        case 'ALTITUDE': {
          const v = s.Barometer && s.Barometer.getAltitude ? s.Barometer.getAltitude() : null
          return typeof v === 'number' ? (Math.round(v) + ' M') : '-- M'
        }
        case 'HUMIDITY': {
          const f = s.Weather && s.Weather.getForecast ? s.Weather.getForecast() : null
          const h = f && f.tideData ? f.tideData.humidity : null
          return (typeof h === 'number' ? h : '--') + '%'
        }
        case 'UVI': {
          const f = s.Weather && s.Weather.getForecast ? s.Weather.getForecast() : null
          const u = f && f.forecastData && f.forecastData.data && f.forecastData.data[0] ? f.forecastData.data[0].uvi : null
          return 'UV ' + (typeof u === 'number' ? u : '--')
        }
        case 'WIND': {
          const f = s.Weather && s.Weather.getForecast ? s.Weather.getForecast() : null
          const w = f && f.forecastData && f.forecastData.data && f.forecastData.data[0] ? f.forecastData.data[0].wind : null
          return typeof w === 'number' ? (w + ' KM') : '--'
        }
        case 'SUN_RISE':
        case 'SUN_SET': {
          const f = s.Weather && s.Weather.getForecast ? s.Weather.getForecast() : null
          const td = f && f.tideData && f.tideData.data ? f.tideData.data[0] : null
          const obj = td ? (key === 'SUN_RISE' ? td.sunrise : td.sunset) : null
          return obj && typeof obj.hour === 'number' ? (pad2(obj.hour) + ':' + pad2(obj.minute)) : '--:--'
        }
        case 'MOON': {
          const jd = daysSinceJ2000(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes())
          const age = (((jd - 5.597) % 29.530588) + 29.530588) % 29.530588
          const illum = Math.round(((1 - Math.cos((age / 29.530588) * Math.PI * 2)) / 2) * 100)
          return illum + '%'
        }
        case 'BODY_TEMP': {
          const cur = s.BodyTemperature ? s.BodyTemperature.getCurrent() : null
          const v = cur && typeof cur.current === 'number' ? cur.current : null
          return (v !== null ? v.toFixed(1) : '--') + '°C'
        }
        case 'DATE':
          return pad2(t.getDate()) + '/' + pad2(t.getMonth())
        case 'WEEK': {
          const wd = new Date(t.getFullYear(), t.getMonth() - 1, t.getDate()).getDay()
          return loc.week[wd]
        }
        default:
          return '--'
      }
    } catch (e) {
      return '--'
    }
  },

  // ── Renderizado curvo tangencial exacto (orientación idéntica a la imagen original) ──
  updateAllSlots() {
    this.state.slots.forEach((slot) => {
      const text = this.readMetricText(slot.activeKey)
      if (text === slot.lastText) return
      slot.lastText = text
      this.renderCurvedSlot(slot, text)
    })
  },

  renderCurvedSlot(slot, text) {
    const cfg = slot.cfg
    const chars = text.slice(0, cfg.maxChars).split('')
    const iconAdv = 16
    const iconGap = 5

    // Construye secuencia ordenada de elementos (icono + glifos) con su ancho angular
    const items = []
    if (cfg.iconSide === 'start') items.push({ kind: 'icon', adv: iconAdv + iconGap })
    chars.forEach((ch) => items.push({ kind: 'char', ch, adv: glyphAdvance(ch) }))
    if (cfg.iconSide === 'end') items.push({ kind: 'icon', adv: iconAdv + iconGap })

    let totalW = 0
    items.forEach((it) => { totalW += it.adv })

    const centerRad = cfg.centerDeg * DEG2RAD
    let cur = -totalW / 2
    let gIdx = 0

    items.forEach((it) => {
      const mid = cur + it.adv / 2
      cur += it.adv
      const ang = cfg.bottomMode ? (centerRad + mid / cfg.radius) : (centerRad - mid / cfg.radius)
      const angDeg = ang * RAD2DEG
      const x = CX + cfg.radius * Math.cos(ang)
      const y = CY - cfg.radius * Math.sin(ang)
      const rot = Math.round(normDeg(cfg.bottomMode ? (270 - angDeg) : (90 - angDeg)))

      if (it.kind === 'icon') {
        slot.iconWidget.setProperty(prop.MORE, {
          x: Math.round(x - 12),
          y: Math.round(y - 12),
          w: 24,
          h: 24,
          pos_x: 0,
          pos_y: 0,
          center_x: 12,
          center_y: 12,
          angle: rot
        })
      } else {
        const src = charToGlyph(it.ch)
        if (src && gIdx < slot.glyphWidgets.length) {
          const gw = slot.glyphWidgets[gIdx++]
          gw.setProperty(prop.MORE, {
            x: Math.round(x - 11),
            y: Math.round(y - 11),
            w: 22,
            h: 22,
            pos_x: 0,
            pos_y: 0,
            center_x: 11,
            center_y: 11,
            angle: rot,
            src
          })
          gw.setProperty(prop.VISIBLE, true)
        }
      }
    })

    // Oculta los glifos sobrantes
    for (let i = gIdx; i < slot.glyphWidgets.length; i++) {
      slot.glyphWidgets[i].setProperty(prop.VISIBLE, false)
    }
  }
})
