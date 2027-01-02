# Grand Planetarium — Zepp OS Watchface

<p align="center">
  <img src="store/preview_360x360_es.png" alt="Gran Planetario (ES)" width="220" />
  &nbsp;&nbsp;
  <img src="store/preview_360x360_en.png" alt="Grand Planetarium (EN)" width="220" />
  &nbsp;&nbsp;
  <img src="store/preview_aod_360x360.png" alt="Always-On Display (AOD)" width="220" />
</p>

<p align="center">
  <img src="store/planetarium_orbit_demo.gif" alt="Real-time J2000 planetary orbits demo" width="240" />
</p>

<p align="center">
  <strong>Amazfit Active Max (480×480) · Zepp OS 5 / 6.5 (API 4.0 – 4.2)</strong><br />
  <a href="#español">🇪🇸 Español</a> ·
  <a href="#english">🇬🇧 English</a> ·
  <a href="#descripción-en-texto-plano-para-tiendas--plain-text-store-descriptions">📝 Store Copy (Plain Text)</a>
</p>

---

## Español

**Gran Planetario** es una esfera astronómica para **Amazfit Active Max** desarrollada con **Zepp OS (API 4.2)** que simula en tiempo real la posición heliocéntrica de los **8 planetas del sistema solar** y la **Luna** sobre sus órbitas excéntricas, con modo **Always-On Display (AOD)** propio de muy bajo consumo AMOLED, personalización nativa desde el reloj y soporte multiidioma automático.

### Capacidades completas

- **Planetario heliocéntrico en tiempo real (J2000):**
  - Calcula mediante la ecuación del centro (época J2000) la longitud eclíptica verdadera de **Mercurio (88 d)**, **Venus (225 d)**, **la Tierra (365 d)**, **Marte (687 d)**, **Júpiter (11.9 a)**, **Saturno con sus anillos (29.5 a)**, **Urano (84 a)** y **Neptuno (165 a)**.
  - Cada planeta se posiciona en la intersección exacta de su rayo solar con su **órbita excéntrica** desplazada respecto al Sol, con la **Luna** orbitando alrededor de la Tierra en tiempo real.
- **Sol central giratorio y agujas Breguet:**
  - Sol dorado esculpido de **12 garras flamígeras** que gira suavemente 360° cada minuto por hardware (`widget.TIME_POINTER`) actuando como segundero central.
  - Agujas analógicas estilo **Breguet** en acero azulado de alta definición, acompañadas de reloj digital superior y fecha.
- **Calendario eclíptico exterior de precisión:**
  - Anillo perimetral con los **12 meses**, graduación fina de **360°**, los **12 signos del zodiaco** y una **flecha roja** alineada al día y hora exactos dentro del sector de 30° del mes actual.
- **Modo Always-On Display (AOD) propio de bajo consumo AMOLED:**
  - Diseñado en continuidad exacta con la esfera principal sobre **negro puro (`#000000`)** con un **OPR medio de ~1.3 %** (muy por debajo del límite del 15 % de Zepp Store, ideal para batería y protección anti-quemado).
  - Muestra las **8 órbitas excéntricas** en trazo zafiro tenue, los **8 planetas en tiempo real** (incluido Saturno con anillo), **agujas Breguet caladas atenuadas**, un **Sol dorado calado estático** (sin refresco de 1 Hz), índices horarios minimalistas y hora/fecha digital atenuada.
- **Personalización completa directamente desde el reloj (`editable: 1`):**
  - **Nombres de los planetas (`WATCHFACE_EDIT_BG`):** elige entre mostrar los nombres y periodos orbitales de los 8 planetas (*PLANET NAMES: ON*) u ocultarlos para una vista astronómica pura (*PLANET NAMES: OFF*).
  - **4 complicaciones curvas editables (`WATCHFACE_EDIT_GROUP`):** orientadas tangencialmente alrededor del borde interior (izquierda 9 h, derecha 3 h, abajo izquierda 7:30 y abajo derecha 4:30) y configurables con cualquiera de las opciones soportadas por Zepp OS:
    - *Batería, Pasos, Frecuencia cardíaca, Clima / Temperatura (actual, máxima, mínima), Calorías, Distancia, PAI diario, PAI semanal, Horas de pie, Estrés, SpO₂, Sueño, Quema de grasa, Presión barométrica, Altitud, Humedad, Índice UV, Viento, Amanecer, Atardecer, Fase lunar, Temperatura corporal, Fecha y Día de la semana.*
  - **Inicialización bajo demanda de sensores:** solo se activan los sensores seleccionados en los 4 indicadores activos.
- **Multiidioma automático sincronizado con el móvil:**
  - Detecta el idioma del sistema mediante `getLanguage()` (`@zos/settings`, sin permisos adicionales).
  - **Anillos exteriores de meses y zodiaco localizados** en **8 idiomas:** Español, Inglés, Francés, Alemán, Italiano, Portugués, Neerlandés y Catalán.
  - **Fecha, nombres de planetas y unidades** localizados en **14 idiomas:** los 8 anteriores más Polaco, Turco, Ruso, Chino, Japonés y Coreano.

### Estructura del proyecto

```text
grand-planetarium/
├── app.js                                        # Ciclo de vida de la app
├── app.json                                      # Manifiesto Zepp OS v3 (API 4.0–4.2, permisos, editable, i18n)
├── watchface/
│   └── index.js                                  # Motor astronómico J2000, AOD propio, widgets editables y sensores
├── assets/
│   └── amazfit-active-max.r/                     # Recursos 480×480 (esfera Normal/AOD, anillos i18n, planetas, Sol, agujas, glifos e iconos)
└── store/
    ├── preview_360x360_es.png                    # Vista previa tienda (ES, 360×360)
    ├── preview_360x360_en.png                    # Vista previa tienda (EN, 360×360)
    ├── preview_aod_360x360.png                   # Vista previa modo AOD (360×360)
    ├── planetarium_orbit_demo.gif                # Demostración animada de 1 año orbital (360×360)
    └── Grand_Planetarium_Amazfit_Active_Max.zip  # Paquete compilado para AmazfitWatchFaces.com
```

### Desarrollo, pruebas y compilación

Requisitos: [Node.js](https://nodejs.org/), `@zeppos/zeus-cli` (`npm i -g @zeppos/zeus-cli`) y **Zepp OS Simulator** (para pruebas locales).

```bash
# Ejecutar en el simulador de Zepp OS (abrir el simulador primero)
zeus dev

# Instalar en tu Amazfit Active Max mediante QR (Modo Desarrollador en la app Zepp)
zeus login
zeus preview

# Compilar el paquete .zab de producción para Zepp Console
zeus build
```

---

## English

**Grand Planetarium** is an astronomical watchface for the **Amazfit Active Max** built on **Zepp OS (API 4.2)**. It computes the real-time heliocentric positions of all **8 solar system planets** and **Earth's Moon** along their eccentric orbits, featuring a matching ultra-low-OPR custom **Always-On Display (AOD)**, native on-watch customization, and automatic multi-language support.

### Full Feature Set

- **Real-Time Heliocentric Solar System (J2000):**
  - Uses the J2000 equation of center to compute the true ecliptic longitude of **Mercury (88d)**, **Venus (225d)**, **Earth (365d)**, **Mars (687d)**, **Jupiter (11.9y)**, **ringed Saturn (29.5y)**, **Uranus (84y)**, and **Neptune (165y)**.
  - Places each planet at the exact intersection of its solar ray with its **eccentric visual orbit**, while **Earth's Moon** orbits Earth in real time.
- **Rotating Golden Sun & Breguet Hands:**
  - Sculpted **12-claw golden central Sun** rotating smoothly 360° per minute via hardware-accelerated `widget.TIME_POINTER` as a central seconds indicator.
  - High-resolution blued-steel **Breguet-style analog hands** paired with a crisp top digital clock and date.
- **Precision Outer Ecliptic Calendar:**
  - Perimeter ring featuring all **12 months**, fine **360° graduations**, the **12 zodiac signs**, and a **red pointer** aligned to the exact day and hour within the current month's 30° sector.
- **Matching Low-OPR Always-On Display (AOD):**
  - Custom-designed to mirror the active dial on **pure AMOLED black (`#000000`)** at **~1.3% average OPR** (well below Zepp Store's 15% cap for maximum battery life and burn-in safety).
  - Displays dimmed sapphire wireframes of all **8 eccentric orbits**, live miniature positions of all **8 planets** (including ringed Saturn), **hollow dimmed Breguet hands**, a **static hollow golden sunburst** (no 1 Hz refresh), minimalist hour indices, and dimmed digital time and date.
- **Full On-Watch Customization (`editable: 1`):**
  - **Planet Labels Toggle (`WATCHFACE_EDIT_BG`):** switch directly on the watch between showing planet names and orbital periods (*PLANET NAMES: ON*) or a pure astronomical dial (*PLANET NAMES: OFF*).
  - **4 Editable Curved Complications (`WATCHFACE_EDIT_GROUP`):** oriented tangentially along the inner rim (left 9h, right 3h, bottom-left 7:30, bottom-right 4:30) and customizable with all supported Zepp OS metrics:
    - *Battery, Steps, Heart Rate, Weather / Temperature (current, high, low), Calories, Distance, Daily PAI, Weekly PAI, Stand Hours, Stress, SpO₂, Sleep, Fat Burning, Barometric Pressure, Altitude, Humidity, UV Index, Wind, Sunrise, Sunset, Moon Phase, Body Temperature, Date, and Weekday.*
  - **Lazy Sensor Initialization:** only instantiates the sensors actively assigned to your 4 slots.
- **Automatic Multi-Language Support (Phone-Synced):**
  - Automatically detects the watch language synced from your smartphone via `getLanguage()` (`@zos/settings`, zero extra permissions).
  - **Localized outer Month & Zodiac rings** in **8 languages:** English, Spanish, French, German, Italian, Portuguese, Dutch, and Catalan.
  - **Localized dates, planet names, and units** in **14 languages:** the 8 above plus Polish, Turkish, Russian, Chinese, Japanese, and Korean.

### Development & Build

Prerequisites: [Node.js](https://nodejs.org/), `@zeppos/zeus-cli` (`npm i -g @zeppos/zeus-cli`), and the **Zepp OS Simulator** (for local testing).

```bash
# Run on Zepp OS Simulator (launch the Simulator first)
zeus dev

# Install directly on Amazfit Active Max via QR code (Zepp App Developer Mode)
zeus login
zeus preview

# Build production .zab package for Zepp Console
zeus build
```

---

## Descripción en texto plano para tiendas / Plain-Text Store Descriptions

Listas para copiar y pegar directamente en **Zepp Console** y **AmazfitWatchFaces.com** (sin formato Markdown ni marcas registradas).

### Español — Versión corta (388 caracteres, límite 400)

```text
Esfera astronómica en tiempo real con los 8 planetas y la Luna sobre órbitas excéntricas (J2000), Sol dorado giratorio como segundero, agujas Breguet y calendario de meses y zodiaco. Personaliza desde el reloj los 4 indicadores curvos (batería, pasos, pulso, clima y más) y mostrar u ocultar nombres de planetas. Multiidioma automático y AOD astronómico propio en negro puro AMOLED.
```

### Español — Versión completa (texto plano)

```text
Lleva el sistema solar en tu muñeca con Gran Planetario, una esfera astronómica para Amazfit Active Max que calcula en tiempo real la posición heliocéntrica de los 8 planetas y la Luna sobre sus órbitas excéntricas.

Características principales:
- Planetario heliocéntrico en tiempo real (J2000): Mercurio, Venus, la Tierra con la Luna orbitando a su alrededor, Marte, Júpiter, Saturno con sus anillos, Urano y Neptuno avanzan de forma precisa según la fecha y hora actuales.
- Sol central giratorio y agujas Breguet: Sol dorado esculpido de 12 garras que gira suavemente cada minuto como segundero central, acompañado de agujas analógicas estilo Breguet en acero azulado y reloj digital superior.
- Calendario eclíptico exterior: anillo con los 12 meses, escala de 360 grados, los 12 signos del zodiaco y flecha roja alineada al punto exacto del mes actual.
- Modo Always-On Display (AOD) astronómico propio: diseñado a juego sobre negro puro AMOLED de muy bajo consumo (~1.3% OPR), con las 8 órbitas tenues, los 8 planetas en tiempo real, agujas Breguet caladas, Sol dorado calado estático y hora/fecha atenuadas.
- Totalmente personalizable desde el reloj: activa o desactiva los nombres y periodos orbitales de los planetas y configura las 4 complicaciones curvas con cualquier métrica soportada por Zepp OS (batería, pasos, frecuencia cardíaca, clima, calorías, distancia, PAI, horas de pie, estrés, SpO2, sueño, quema de grasa, presión barométrica, altitud, humedad, UV, viento, amanecer, atardecer, fase lunar, temperatura corporal, fecha y día de la semana).
- Multiidioma automático: se adapta al idioma de tu móvil (español, inglés, francés, alemán, italiano, portugués, neerlandés, catalán y más), traduciendo el anillo exterior, la fecha, los planetas y las unidades.
```

### English — Short Version (376 characters, under 400 limit)

```text
Real-time astronomical watchface tracking all 8 planets and the Moon on eccentric orbits (J2000), with a rotating golden Sun seconds indicator, Breguet hands, and a month & zodiac ring. Customize all 4 curved complications (battery, steps, heart rate, weather & more) and toggle planet names on your watch. Auto multi-language and matching low-OPR pure-black AMOLED AOD.
```

### English — Full Version (Plain Text)

```text
Wear the solar system on your wrist with Grand Planetarium, an astronomical watchface for Amazfit Active Max that computes the real-time heliocentric positions of all 8 planets and Earth's Moon along their eccentric orbits.

Key features:
- Real-Time Solar System (J2000): Mercury, Venus, Earth with its orbiting Moon, Mars, Jupiter, ringed Saturn, Uranus, and Neptune move accurately according to the current date and time.
- Rotating Golden Sun & Breguet Hands: A sculpted 12-claw golden central Sun smoothly rotates once per minute as the seconds indicator, paired with blued-steel Breguet-style analog hands and a crisp top digital clock.
- Outer Ecliptic Calendar Ring: Perimeter dial featuring all 12 months, 360-degree graduations, the 12 zodiac signs, and a red pointer aligned to the exact day within the current month.
- Matching Low-OPR Always-On Display (AOD): Custom pure-black AMOLED design (~1.3% OPR) showing dimmed eccentric orbit wireframes, live miniature positions of all 8 planets, hollow dimmed Breguet hands, a static hollow golden sunburst, and dimmed digital time and date.
- Full On-Watch Customization: Toggle planet names and orbital periods ON or OFF and customize all 4 tangentially curved complications with any supported Zepp OS metric (battery, steps, heart rate, weather, calories, distance, PAI, stand hours, stress, SpO2, sleep, fat burning, barometric pressure, altitude, humidity, UV index, wind, sunrise, sunset, moon phase, body temperature, date, and weekday).
- Automatic Multi-Language Support: Automatically syncs with your phone language (English, Spanish, French, German, Italian, Portuguese, Dutch, Catalan, and more), localizing the outer dial ring, date, planet names, and units.
```
