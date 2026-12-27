# Grand Planetarium — Zepp OS Watchface

<p align="center">
  <img src="store/preview_360x360_es.png" alt="Gran Planetario (ES)" width="260" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="store/preview_360x360_en.png" alt="Grand Planetarium (EN)" width="260" />
</p>

<p align="center">
  <strong>Amazfit Active Max (480×480) · Zepp OS 5 / 6.5 (API 4.0 – 4.2)</strong><br />
  <a href="#español">🇪🇸 Español</a> · <a href="#english">🇬🇧 English</a>
</p>

---

## Español

**Gran Planetario** es una esfera astronómica para **Amazfit Active Max** construida con **Zepp OS (API 4.2)** que calcula en tiempo real la posición heliocéntrica de los **8 planetas del sistema solar** y la **Luna** sobre sus órbitas excéntricas.

### Características principales

- **Planetario heliocéntrico en tiempo real (J2000):** Mercurio, Venus, la Tierra (con la Luna orbitando a su alrededor), Marte, Júpiter, Saturno con sus anillos, Urano y Neptuno avanzan de forma astronómicamente precisa según la fecha y hora actuales.
- **Sol central giratorio:** Sol dorado esculpido de 12 garras que gira continuamente por hardware (`widget.TIME_POINTER`, 1 vuelta por minuto) como segundero central, acompañado de agujas analógicas estilo Breguet en acero azulado.
- **Calendario eclíptico exterior:** Anillo perimetral con meses, graduación de 360°, signos del zodiaco y flecha roja alineada al punto exacto del mes actual.
- **Totalmente personalizable desde el reloj:**
  - Activa o desactiva los **nombres y periodos orbitales de los planetas** (`WATCHFACE_EDIT_BG`).
  - Configura las **4 complicaciones curvas** orientadas tangencialmente al borde con cualquiera de los indicadores soportados por Zepp OS (`WATCHFACE_EDIT_GROUP`): batería, pasos, frecuencia cardíaca, clima/temperatura, calorías, distancia, PAI diario/semanal, horas de pie, estrés, SpO₂, sueño, quema de grasa, presión barométrica, altitud, humedad, índice UV, viento, amanecer, atardecer, fase lunar, temperatura corporal, fecha y día de la semana.
- **Multiidioma automático:** Se adapta automáticamente al idioma sincronizado desde el móvil (`@zos/settings` → `getLanguage()`), incluyendo anillos exteriores de meses/zodiaco en **español, inglés, francés, alemán, italiano, portugués, neerlandés y catalán**, además de traducción de fecha y planetas en más idiomas.
- **Always-On Display (AOD) optimizado:** Pantalla en negro puro AMOLED con hora digital, fecha y agujas analógicas para minimizar el consumo energético.

### Estructura del proyecto

```text
grand-planetarium/
├── app.js                                 # Ciclo de vida de la app
├── app.json                               # Manifiesto Zepp OS v3 (API 4.0–4.2, permisos, i18n)
├── watchface/
│   └── index.js                           # Lógica astronómica J2000, widgets editables y sensores
├── assets/
│   └── amazfit-active-max.r/              # Recursos 480×480 (esfera, anillos i18n, planetas, Sol, agujas, glifos e iconos)
└── store/
    ├── preview_360x360_es.png             # Vista previa tienda (ES)
    └── preview_360x360_en.png             # Vista previa tienda (EN)
```

### Desarrollo y compilación

Requisitos: [Node.js](https://nodejs.org/), `@zeppos/zeus-cli` (`npm i -g @zeppos/zeus-cli`) y **Zepp OS Simulator** (opcional para pruebas locales).

```bash
# Ejecutar en el simulador de Zepp OS (con el simulador abierto)
zeus dev

# Generar código QR para instalar en tu Amazfit Active Max (Modo Desarrollador)
zeus login
zeus preview

# Compilar paquete .zab de producción para publicar en Zepp Console
zeus build
```

---

## English

**Grand Planetarium** is an astronomical watchface for the **Amazfit Active Max** built with **Zepp OS (API 4.2)** that computes the real-time heliocentric positions of all **8 planets of the solar system** and **Earth's Moon** along their eccentric orbits.

### Key Features

- **Real-Time Heliocentric Solar System (J2000):** Mercury, Venus, Earth (with its orbiting Moon), Mars, Jupiter, ringed Saturn, Uranus, and Neptune move continuously according to the current date and time.
- **Rotating Golden Sun Seconds:** Sculpted 12-claw golden central Sun smoothly rotating once per minute via hardware-accelerated `widget.TIME_POINTER`, paired with blued-steel Breguet-style analog hands.
- **Outer Ecliptic Calendar Ring:** Perimeter ring displaying months, 360° degree ticks, zodiac signs, and a red annual pointer aligned to the exact day within the current month.
- **Customizable Directly on the Watch:**
  - Toggle **planet names and orbital periods** ON or OFF (`WATCHFACE_EDIT_BG`).
  - Customize all **4 curved edge complications** with any supported Zepp OS metric (`WATCHFACE_EDIT_GROUP`): battery, steps, heart rate, weather/temperature, calories, distance, daily/weekly PAI, stand hours, stress, SpO₂, sleep, fat burning, barometric pressure, altitude, humidity, UV index, wind, sunrise, sunset, moon phase, body temperature, date, and weekday.
- **Automatic Multi-Language Support:** Automatically detects the system language synced from your phone (`@zos/settings` → `getLanguage()`), including localized outer month/zodiac rings in **Spanish, English, French, German, Italian, Portuguese, Dutch, and Catalan**, plus localized dates and planet names for additional languages.
- **Battery-Friendly AMOLED AOD:** Minimalist pure-black Always-On Display showing digital time, date, and analog hands.

### Project Structure

```text
grand-planetarium/
├── app.js                                 # App lifecycle entry
├── app.json                               # Zepp OS v3 manifest (API 4.0–4.2, permissions, i18n)
├── watchface/
│   └── index.js                           # J2000 astronomical engine, editable slots & sensors
├── assets/
│   └── amazfit-active-max.r/              # 480×480 assets (dial, i18n rings, planets, Sun, hands, glyphs & icons)
└── store/
    ├── preview_360x360_es.png             # Store preview (ES)
    └── preview_360x360_en.png             # Store preview (EN)
```

### Development & Build

Prerequisites: [Node.js](https://nodejs.org/), `@zeppos/zeus-cli` (`npm i -g @zeppos/zeus-cli`), and the **Zepp OS Simulator** (optional for local preview).

```bash
# Run on Zepp OS Simulator (make sure the Simulator is open first)
zeus dev

# Generate a QR code to install directly on your Amazfit Active Max (Developer Mode)
zeus login
zeus preview

# Build production .zab package for Zepp Console submission
zeus build
```
