// ===== PORTFOLIO DATA ACTIVE STATE =====
let portfolioData = null;

// ===== THEME & COLOR CACHING & TYPOGRAPHY MANAGER =====
const THEME_PRESETS = [
  {
    id: "astra",
    name: "Astra Space",
    desc: "Pure space black, starlight white & cobalt blue — default",
    dark: { accent: "#539AF8", accent2: "#A4CDFB", bg: "#000000", bgElevated: "#0B0B0C", surface: "#111111", text: "#FFFFFF" },
    light: { accent: "#173E76", accent2: "#2C67C5", bg: "#FFFFFF", bgElevated: "#F7F8FA", surface: "#F5F6F8", text: "#0A0A0A" }
  },
  {
    id: "terracotta",
    name: "Terracotta Studio",
    desc: "Warm terracotta & charcoal",
    dark: { accent: "#D97757", accent2: "#E5984B", bg: "#141413", bgElevated: "#1C1C1A", surface: "#1C1C1A", text: "#FAF9F5" },
    light: { accent: "#D97757", accent2: "#E5984B", bg: "#FAF9F5", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#141413" }
  },
  {
    id: "copper",
    name: "Precision Copper",
    desc: "Warm copper + desaturated teal",
    dark: { accent: "#FF7E4A", accent2: "#5BC0BE", bg: "#0B0E14", bgElevated: "#12151F", surface: "#181B28", text: "#EAE6DD" },
    light: { accent: "#D65A28", accent2: "#2A7D7B", bg: "#FCFAF7", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#1A1C1E" }
  },
  {
    id: "volt",
    name: "Obsidian Volt",
    desc: "Electric volt + plasma cyan on pitch obsidian",
    dark: { accent: "#C4FF1A", accent2: "#38E8FF", bg: "#050608", bgElevated: "#0A0D12", surface: "#0F131C", text: "#F4F7FA" },
    light: { accent: "#16A34A", accent2: "#0284C7", bg: "#F4F6F9", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#090C12" }
  },
  {
    id: "cobalt",
    name: "Hyper Cobalt",
    desc: "Electric cobalt + ice violet on deep carbon",
    dark: { accent: "#3B82F6", accent2: "#22D3EE", bg: "#05070B", bgElevated: "#0B0F17", surface: "#101624", text: "#F1F5F9" },
    light: { accent: "#2563EB", accent2: "#0891B2", bg: "#F3F6FB", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#0F172A" }
  },
  {
    id: "aurora",
    name: "Emerald Aurora",
    desc: "Laser mint + sky cyan on nocturnal slate",
    dark: { accent: "#10B981", accent2: "#38BDF8", bg: "#050807", bgElevated: "#0A100E", surface: "#0F1916", text: "#ECFDF5" },
    light: { accent: "#059669", accent2: "#0284C7", bg: "#F2F7F5", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#0B1512" }
  },
  {
    id: "infrared",
    name: "Infrared Silicon",
    desc: "Crimson laser + amber pulse on matte obsidian",
    dark: { accent: "#FF4D6D", accent2: "#FFB703", bg: "#080507", bgElevated: "#120A0E", surface: "#1A0F15", text: "#F8F4F6" },
    light: { accent: "#E11D48", accent2: "#D97706", bg: "#F8F4F6", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#140A0E" }
  },
  {
    id: "titanium",
    name: "Monochrome Titanium",
    desc: "Pure titanium white + silver steel",
    dark: { accent: "#E2E8F0", accent2: "#94A3B8", bg: "#060709", bgElevated: "#0D0F13", surface: "#14171D", text: "#F8FAFC" },
    light: { accent: "#111827", accent2: "#475569", bg: "#F4F5F7", bgElevated: "#FFFFFF", surface: "#FFFFFF", text: "#090B0E" }
  }
];

const GOOGLE_FONTS_HEADING = [
  { name: "Inter", family: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif" },
  { name: "Space Grotesk", family: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif" },
  { name: "Sora", family: "'Sora', sans-serif" },
  { name: "Syne", family: "'Syne', sans-serif" },
  { name: "Instrument Sans", family: "'Instrument Sans', sans-serif" },
  { name: "IBM Plex Sans", family: "'IBM Plex Sans', sans-serif" },
  { name: "Newsreader", family: "'Newsreader', serif" }
];

const GOOGLE_FONTS_BODY = [
  { name: "Inter", family: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif" },
  { name: "Space Grotesk", family: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif" },
  { name: "Plus Jakarta Sans", family: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" },
  { name: "Instrument Sans", family: "'Instrument Sans', sans-serif" },
  { name: "IBM Plex Sans", family: "'IBM Plex Sans', sans-serif" },
  { name: "Work Sans", family: "'Work Sans', sans-serif" }
];

const GOOGLE_FONTS_MONO = [
  { name: "JetBrains Mono", family: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" },
  { name: "Space Mono", family: "'Space Mono', monospace" },
  { name: "IBM Plex Mono", family: "'IBM Plex Mono', monospace" },
  { name: "Fragment Mono", family: "'Fragment Mono', monospace" }
];

const DEFAULT_THEME = {
  version: 5,
  preset: "astra",
  dark: {
    accent: "#539AF8",
    accent2: "#A4CDFB",
    bg: "#000000",
    bgElevated: "#0B0B0C",
    surface: "#111111",
    text: "#FFFFFF"
  },
  light: {
    accent: "#173E76",
    accent2: "#2C67C5",
    bg: "#FFFFFF",
    bgElevated: "#F7F8FA",
    surface: "#F5F6F8",
    text: "#0A0A0A"
  },
  fonts: {
    heading: "Inter",
    body: "Inter",
    mono: "JetBrains Mono"
  },
  pointer: {
    enabled: false,
    mode: "none",
    color: "#539AF8",
    radius: 180,
    intensity: 10
  }
};

function hexToRgb(hex) {
  if (!hex) return "217, 119, 87";
  let c = hex.replace("#", "").trim();
  if (c.length === 3) c = c.split("").map((x) => x + x).join("");
  if (c.length !== 6) return "217, 119, 87";
  const num = parseInt(c, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

function getContrastInk(hex) {
  const rgbStr = hexToRgb(hex);
  const [r, g, b] = rgbStr.split(",").map((n) => parseInt(n.trim(), 10) / 255);
  const toLinear = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const lum = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return lum > 0.24 ? "#141413" : "#FAF9F5";
}

function loadGoogleFont(fontName) {
  if (!fontName || fontName === "System Sans") return;
  const linkId = `gfont-${fontName.replace(/\s+/g, "-").toLowerCase()}`;
  if (!document.getElementById(linkId)) {
    const link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@400;500;600;700;800&display=swap`;
    document.head.appendChild(link);
  }
}

function getSystemTheme() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredTheme() {
  try {
    const saved = sessionStorage.getItem("portfolio_theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch (e) {}
  return null;
}

const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let isDarkTheme = (document.documentElement.getAttribute("data-theme") || getStoredTheme() || "dark") === "dark";

function updateThemeColors() {
  isDarkTheme = document.documentElement.getAttribute("data-theme") === "dark";
}

function applyCustomTheme(themeData) {
  const currentTheme = themeData || (portfolioData && portfolioData.theme) || DEFAULT_THEME;
  if (!currentTheme) return;

  const isDark = (document.documentElement.getAttribute("data-theme") || "dark") === "dark";
  const colors = (isDark ? currentTheme.dark : currentTheme.light) || {};
  const fonts = currentTheme.fonts || {};
  const root = document.documentElement;

  if (colors.accent) {
    root.style.setProperty("--accent", colors.accent);
    root.style.setProperty("--btn-on-accent", getContrastInk(colors.accent));
    root.style.setProperty("--glow", `color-mix(in srgb, ${colors.accent} 28%, transparent)`);
  }
  if (colors.accent2) {
    root.style.setProperty("--accent-2", colors.accent2);
  }
  if (colors.bg) {
    root.style.setProperty("--bg", colors.bg);
  }
  if (colors.bgElevated) {
    root.style.setProperty("--bg-elevated", colors.bgElevated);
  }
  if (colors.surface) {
    root.style.setProperty("--surface", colors.surface);
    root.style.setProperty("--surface-strong", colors.surface);
  }
  if (colors.text) {
    root.style.setProperty("--text", colors.text);
  }

  if (fonts.heading) {
    loadGoogleFont(fonts.heading);
    const headingDef = GOOGLE_FONTS_HEADING.find((f) => f.name === fonts.heading);
    root.style.setProperty("--font-heading", headingDef ? headingDef.family : `'${fonts.heading}', sans-serif`);
  }
  if (fonts.body) {
    loadGoogleFont(fonts.body);
    const bodyDef = GOOGLE_FONTS_BODY.find((f) => f.name === fonts.body);
    root.style.setProperty("--font-body", bodyDef ? bodyDef.family : `'${fonts.body}', sans-serif`);
  }
  if (fonts.mono) {
    loadGoogleFont(fonts.mono);
    const monoDef = GOOGLE_FONTS_MONO.find((f) => f.name === fonts.mono);
    root.style.setProperty("--font-mono", monoDef ? monoDef.family : `'${fonts.mono}', monospace`);
  }

  updateThemeColors();
}

function applyTheme(theme, persist = false) {
  const html = document.documentElement;
  html.setAttribute("data-theme", theme);
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute("content", theme);
  }
  const themeLabel = document.getElementById("themeLabel");
  if (themeLabel) {
    themeLabel.textContent = theme === "light" ? "Light" : "Dark";
  }
  if (persist) {
    try {
      sessionStorage.setItem("portfolio_theme", theme);
    } catch (e) {}
  }
  applyCustomTheme();
  if (typeof window.redrawGalaxyCanvas === "function") {
    window.redrawGalaxyCanvas();
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme") || (isDarkTheme ? "dark" : "light");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(newTheme, true);
}

if (window.matchMedia) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleSystemThemeChange = () => {
    // Keep Astra Dark as default unless user explicitly toggled in this session
  };
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", handleSystemThemeChange);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(handleSystemThemeChange);
  }
}

applyTheme(document.documentElement.getAttribute("data-theme") || getStoredTheme() || "dark", false);

// ===== SCROLL REVEALS & ACTIVE NAV OBSERVERS =====
let revealObserver = null;
function revealVisibleFallback() {
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= vh + 60) {
      el.classList.add("visible");
      if (revealObserver) revealObserver.unobserve(el);
    }
  });
}

function initRevealObserver() {
  if (revealObserver) {
    revealObserver.disconnect();
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min((index % 6) * 60, 300)}ms`;
    revealObserver.observe(element);
  });

  requestAnimationFrame(revealVisibleFallback);
}

window.addEventListener("scroll", revealVisibleFallback, { passive: true });

// Active nav & TOC indicator
const navSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a, .toc-nav a");
let activeSectionId = "";

const navObserver = new IntersectionObserver(
  (entries) => {
    if (window.scrollY < 120) {
      activeSectionId = "hero";
      navLinks.forEach((link) => link.classList.remove("active"));
      return;
    }
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        if (activeSectionId !== id) {
          activeSectionId = id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      }
    });
  },
  { rootMargin: "-25% 0px -65% 0px" }
);

window.addEventListener("scroll", () => {
  if (window.scrollY < 120 && activeSectionId !== "hero") {
    activeSectionId = "hero";
    navLinks.forEach((link) => link.classList.remove("active"));
  }
}, { passive: true });

navSections.forEach((section) => navObserver.observe(section));

// Smooth navigation click handler
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#" || targetId.length <= 1) return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ==========================================================================
// DEFAULT PORTFOLIO DATA STORE (Instant Offline Fallback & Source of Truth)
// ==========================================================================
const DEFAULT_PORTFOLIO_DATA = {
  theme: DEFAULT_THEME,
  hero: {
    eyebrow: "Hardware | Embedded | Power Electronics",
    title: "Reliable electronics from schematic to industry.",
    description:
      "Hardware Design Engineer designing electronic systems, PCBs, and power stages for oil and gas tools, EV charging, motor control, and embedded sensing platforms.",
    email: "ahmedaboeita2233@gmail.com",
    avatar: "profile.jpg",
    linkedin: "https://www.linkedin.com/in/ahmed-aboeita-747948204/",
    github: "https://github.com/AhmedAbo-Eita",
    status: "Available for hardware design roles",
    signals: ["8-layer PCB", "Signal Integrity", "Power Conversion", "Field Testing"],
    quickStats: [
      { label: "Current", value: "MIT-Technologies" },
      { label: "Base", value: "Egypt / KL Malaysia" },
      { label: "Degree", value: "B.Sc. Electrical Power & Machines" }
    ]
  },
  experiences: [
    {
      id: "exp-1",
      role: "Hardware Design Engineer",
      company: "MIT-Technologies",
      dates: "Oct 2024 - Present",
      location: "Hybrid | Egypt / KL Malaysia",
      bullets: [
        "Developing electronic systems, circuits, and PCBs for smart oil and gas tools.",
        "Leading testing and troubleshooting to improve reliability and electronic performance.",
        "Driving design improvements through field feedback and emerging hardware practices."
      ]
    },
    {
      id: "exp-2",
      role: "Hardware Engineer - Internship",
      company: "EVFLASH",
      dates: "Apr 2024 - Aug 2024",
      location: "Cairo, Egypt",
      bullets: [
        "Designed hardware systems for electric vehicle off-board AC chargers.",
        "Analyzed system requirements and created PCB schematics.",
        "Built PCB layouts following industry manufacturing standards."
      ]
    },
    {
      id: "exp-3",
      role: "Hardware Design Trainee",
      company: "Under Dr. Ayman Samy Khalil",
      dates: "Jun 2023 - Oct 2023",
      location: "Training Program",
      bullets: [
        "Designed a DC-DC buck converter from scratch.",
        "Simulated converter behavior using MATLAB Simulink and LTspice.",
        "Generated schematics and PCB layouts using Altium Designer."
      ]
    }
  ],
  projects: [
    {
      id: "bldc-motor-driver",
      isOpenSource: true,
      typeBadgeText: "Open Source",
      typeBadgeClass: "badge-open-source",
      title: "60V / 30A High-Performance BLDC & PMSM Motor Controller (ESC)",
      cardTitle: "BLDC Motor Driver",
      tag: "PCB | Power Electronics | Jan 2026",
      cardExcerpt:
        "High-performance 8-layer power PCB for a brushless DC motor driver, engineered for high-current applications and robust thermal behavior.",
      cardBullets: [
        "8-layer stackup with complex signal integrity management",
        "High-current routing and dedicated ground planes for EMI reduction",
        "Power MOSFETs and driver stages for industrial and robotic systems"
      ],
      hoverImage: "Project/BLDC_MC_V1.0/bldc_top.png",
      description:
        "A compact, high-efficiency, 3-phase Field-Oriented Control (FOC) motor controller designed for high-power robotics, e-mobility, and industrial automation. Built on the STM32G431RBT6 ARM Cortex-M4 MCU and the TI DRV8353HRTAR smart gate driver, this board supports high-frequency switching up to 100 kHz with extensive hardware protection, sensor feedback, and connectivity.",
      specs: [
        { param: "Input DC Bus Voltage (V_BUS)", value: "24V – 60V (60V Maximum)", note: "High-voltage bulk capacitor bank + TVS transient clamping" },
        { param: "Maximum Phase Current", value: "30A Maximum", note: "Dependent on external heatsinking and thermal interface" },
        { param: "Maximum Switching Frequency", value: "Up to 100 kHz PWM", note: "Hardware-accelerated CORDIC/FMAC trigonometric engine" },
        { param: "Operating Temperature (T_A)", value: "-40°C to +125°C", note: "Designed for High-TG180 PCB substrates" },
        { param: "Main Processing Unit", value: "STM32G431RBT6 (170 MHz)", note: "ARM Cortex-M4 with FPU, 128KB Flash, 32KB SRAM" },
        { param: "Gate Driver IC", value: "TI DRV8353HRTAR", note: "Smart Gate Drive (1.4A source / 700mA sink)" },
        { param: "Power MOSFETs", value: "6x Infineon BSC027N10NS5", note: "100V, 2.7 mΩ, SuperSO-8 (TDSON-8)" },
        { param: "Current Sense Shunts", value: "3x 1 mΩ Metal Plate", note: "Low-side 3-shunt topology with Kelvin Sensing" },
        { param: "PCB Stackup / Form Factor", value: "8-Layer High-TG180 FR4", note: "2 oz outer copper / 1 oz inner planes" }
      ],
      features: [
        {
          title: "1. Processing & Control Core",
          items: [
            "STM32G431RBT6 MCU: High-performance motor control MCU with integrated CORDIC co-processor for near-zero latency Park/Clarke transformations.",
            "Dual Clock Source: 24 MHz primary oscillator for system PLL and 32.768 kHz crystal for precise real-time timing.",
            "Onboard Memory: 256 Kbit SPI EEPROM (25LC256-E/SN) for non-volatile calibration parameters, PID coefficients, and motor profiles."
          ]
        },
        {
          title: "2. Inverter Power Stage & Gate Drive",
          items: [
            "Smart Gate Driver (DRV8353H): Eliminates external gate resistors via software-tunable IDRIVE configuration with integrated V_DS monitoring for shoot-through protection.",
            "Optimized Power Stage: Low R_DS(on) (2.7 mΩ) 100V OptiMOS 5 MOSFETs paired with localized 1 nF + 4.7 Ω switch-node RC snubbers to eliminate parasitic ringing.",
            "DC-Link Decoupling: Low-ESR parallel ceramic capacitor bank (4x 47 µF + 2x 100 nF) immediately across the inverter bridge for fast switching transient absorption."
          ]
        },
        {
          title: "3. Sensing & Signal Conditioning",
          items: [
            "3-Phase Low-Side Current Sensing: 1 mΩ shunts routed via strict 4-wire Kelvin differential pairs directly into DRV8353 current sense amplifiers.",
            "Phase Voltage / Sensorless BEMF Sensing: Three buffered resistor divider networks (100 kΩ / 2.7 kΩ) with filter capacitors."
          ]
        }
      ],
      images: [
        {
          src: "Project/BLDC_MC_V1.0/bldc_top.png",
          caption: "Top-side 3D render of BLDC MC V1.0 (Controller, Gate Driver, Inverter Power Stage & Connectors)",
          label: "Top 3D View"
        },
        {
          src: "Project/BLDC_MC_V1.0/bldc_bottom.png",
          caption: "Bottom-side 3D render of BLDC MC V1.0 (Bulk Capacitors, Power Decoupling & Hall Sensor Conditioning)",
          label: "Bottom 3D View"
        }
      ],
      actions: [
        { label: "View on GitHub", url: "https://github.com/AhmedAbo-Eita/BLDC_Motor_Driver", isPrimary: true },
        { label: "Hardware Readme", url: "https://github.com/AhmedAbo-Eita/BLDC_Motor_Driver/blob/main/Hardware/BLDC_MC_V1.0/Readme.md", isPrimary: false }
      ]
    },
    {
      id: "mixed-signal-board",
      isOpenSource: true,
      typeBadgeText: "Open Source",
      typeBadgeClass: "badge-open-source",
      title: "Mixed Signal Acquisition & Generation Board",
      cardTitle: "Mixed Signal Board",
      tag: "KiCad 8.0+ | STM32F103 | 4-Layer Mixed-Signal PCB",
      cardExcerpt:
        "A high-precision, 4-layer Mixed-Signal PCB designed for high-fidelity analog acquisition and precision waveform generation, developed as part of the FEDEVEL Academy course.",
      cardBullets: [
        "4-layer controlled impedance stackup with dedicated AGND/DGND star grounding",
        "14-Bit ADC (250 kSPS) with 3rd-order 25 kHz Butterworth anti-aliasing filter",
        "16-Bit dual-channel DAC with precision 2.5V reference & reconstruction buffer"
      ],
      hoverImage: "Project/Mixed_Signal_Board_FEDEVEL_Course/Mixed_Signal_Board_FEDEVEL_Course_Front.png",
      description:
        "A professional-grade 4-layer Mixed-Signal PCB developed as part of the FEDEVEL Academy Advanced PCB Design Course. Demonstrates industry best practices for mixed-signal design, high-resolution data acquisition, precision signal generation, low-noise dual-domain power delivery, and high-frequency noise mitigation. Interfaces an STM32 ARM Cortex-M3 microcontroller with isolated analog front-ends, high-speed SPI buses, and precision filtering networks.",
      specs: [
        { param: "Microcontroller (MCU)", value: "STM32F103C8T6 (ARM Cortex-M3, 72 MHz)", note: "64KB Flash, 20KB SRAM, High-Speed SPI & USB" },
        { param: "Host & Debug Interface", value: "Reversible USB-C & SWD Header", note: "USBLC6-2SC6 low-capacitance TVS diode array ESD protection" },
        { param: "Digital Power Supply (+3.3VD)", value: "TLV62569DBVR Synchronous Buck", note: "High-efficiency step-down converter supplying up to 250mA+" },
        { param: "Analog Power Supply (+3.3VA)", value: "HT7533-1 Ultra-Low Quiescent LDO", note: "Multi-stage LC/RC ripple suppression filter for ultra-quiet rails" },
        { param: "Analog Acquisition (ADC)", value: "ADC141S626 (14-Bit, up to 250 kSPS)", note: "Differential/single-ended sampling ADC via high-speed SPI" },
        { param: "Signal Conditioning (AFE)", value: "MCP6001 Low-Noise Rail-to-Rail Op-Amp", note: "High-impedance analog frontend buffer" },
        { param: "Anti-Aliasing Filter", value: "3rd-Order Butterworth Low-Pass (fc = 25 kHz)", note: "Active filter rejecting high-frequency harmonics and out-of-band noise" },
        { param: "Analog Input Range", value: "-1.65V to +1.65V (50Ω BNC Input)", note: "Precision DC bias level-shifting to match ADC reference span" },
        { param: "Waveform Generation (DAC)", value: "DAC7563 Dual 16-Bit Voltage Output DAC", note: "Integrated 2.5V 4ppm/°C internal reference" },
        { param: "Output Reconstruction & Buffer", value: "Active Low-Pass Filter + MCP6001 Buffer", note: "Delivering clean 0V to +3.3V analog output swing on 50Ω BNC" },
        { param: "PCB Stackup & Layout", value: "4-Layer Controlled Impedance Stackup", note: "Top Signal / Continuous Ground / Partitioned Power / Bottom Signal" },
        { param: "Grounding Strategy", value: "AGND & DGND Split with Star Connection", note: "Zero digital noise return current through sensitive analog paths" },
        { param: "Design & EDA Tools", value: "KiCad 8.0+ & LTspice", note: "Complete schematic capture, simulation, layout, and manufacturing files" }
      ],
      features: [
        {
          title: "1. Microcontroller & Host Interface",
          items: [
            "STM32F103C8T6 ARM Cortex-M3 running at 72 MHz managing high-speed SPI data transfer.",
            "Reversible USB-C for power delivery and high-speed data communications.",
            "USBLC6-2SC6 low-capacitance TVS diode array protecting USB data lines against ESD transients.",
            "Dedicated SWD (Serial Wire Debug) header for JTAG/SWD programming via ST-Link or J-Link."
          ]
        },
        {
          title: "2. Power Architecture & Low-Noise Regulation",
          items: [
            "Digital Domain (+3.3VD): Powered by TLV62569DBVR high-efficiency synchronous step-down buck converter (supplying up to 250mA+).",
            "Analog Domain (+3.3VA): Linear regulated via HT7533-1 ultra-low quiescent current LDO.",
            "Multi-stage LC/RC low-pass ripple suppression filter network to guarantee an ultra-quiet rail for ADC, DAC, and op-amps."
          ]
        },
        {
          title: "3. Analog Front-End & ADC Acquisition",
          items: [
            "ADC141S626 14-Bit ADC: 50 kSPS to 250 kSPS differential/single-ended sampling ADC via high-speed SPI.",
            "Signal Conditioning: Active Analog Front-End (AFE) based on the low-noise MCP6001 rail-to-rail operational amplifier.",
            "Anti-Aliasing Filter: 3rd-order Butterworth active low-pass filter (fc = 25 kHz) to reject out-of-band noise.",
            "Input Interface: 50Ω BNC connector designed for an analog span of -1.65V to +1.65V with precision DC bias level-shifting."
          ]
        },
        {
          title: "4. Precision DAC & Output Reconstruction",
          items: [
            "DAC7563: Dual-channel, 16-Bit high-accuracy voltage output DAC with internal 2.5V 4ppm/°C reference.",
            "Reconstruction Filter & Output Stage: Active low-pass filter and high-drive output buffer utilizing MCP6001 Op-Amp.",
            "Output Interface: 50Ω BNC connector delivering an output swing of 0V to +3.3V."
          ]
        },
        {
          title: "5. Mixed-Signal PCB Layout & Grounding Strategy",
          items: [
            "4-layer controlled impedance stackup: Layer 1 Top Signal, Layer 2 Ground Plane (AGND/DGND star bridge), Layer 3 Power (+3.3VD, +3.3VA, +5V_USB), Layer 4 Bottom Signal.",
            "Strict physical partitioning between high-speed digital switching signals and low-amplitude analog paths.",
            "Manufacturing-ready Gerber files, complete BOM, and schematic exports for JLCPCB/PCBWay fabrication."
          ]
        }
      ],
      images: [
        {
          src: "Project/Mixed_Signal_Board_FEDEVEL_Course/Mixed_Signal_Board_FEDEVEL_Course_Front.png",
          caption: "Mixed Signal Board — 3D Top-side Photorealistic Render (STM32, USB-C, BNC, ADC/DAC & Filter Stages)",
          label: "Top 3D View"
        }
      ],
      actions: [
        { label: "View on GitHub", url: "https://github.com/AhmedAbo-Eita/Hardware_PCB_Designs/tree/main/Mixed_Signal_Board_FEDEVEL_Course", isPrimary: true },
        { label: "Hardware Readme", url: "https://github.com/AhmedAbo-Eita/Hardware_PCB_Designs/tree/main/Mixed_Signal_Board_FEDEVEL_Course#readme", isPrimary: false }
      ]
    },
    {
      "id": "ecco-lwd",
      isOpenSource: false,
      typeBadgeText: "Private",
      typeBadgeClass: "badge-private",
      title: "ECCO LWD Tool - Ultrasonic Logging While Drilling",
      cardTitle: "ECCO LWD Tool",
      tag: "Oil & Gas | Sensing | Nov 2024",
      cardExcerpt:
        "Logging While Drilling tool using high-frequency ultrasonic sensing to evaluate wellbore conditions in real time. Currently at TRL5 and tested in drilling jobs.",
      cardBullets: [
        "Ultrasonic sensor firing and receiving board design",
        "MAG610 magnetometer interface circuit with MCU integration",
        "Hard iron and soft iron calibration for accurate sensor readings"
      ],
      hoverImage: "",
      description:
        "Logging While Drilling (LWD) downhole electronic platform utilizing high-frequency ultrasonic acoustic sensing to evaluate wellbore geometry, caliper dimensions, and cement integrity in real-time drilling jobs. Engineered specifically for harsh downhole environments featuring high ambient temperatures, severe shock, and intense vibration.",
      specs: [
        { param: "Technology Readiness Level", value: "TRL 5 (Field Tested)", note: "Deployed and validated in actual drilling operations" },
        { param: "Acoustic Transducers", value: "High-Frequency Ultrasonic Transceiver", note: "Custom high-voltage firing and low-noise receiving AFE" },
        { param: "Magnetic Telemetry", value: "MAG610 3-Axis Magnetometer", note: "Hard iron & soft iron digital calibration algorithms implemented" },
        { param: "Operating Environment", value: "Downhole Oil & Gas Wells", note: "High pressure, vibration damping, and elevated temperatures" },
        { param: "Key Engineering Role", value: "Circuit Design & Field Bring-Up", note: "PCB schematics, signal conditioning, and troubleshooting" }
      ],
      features: [
        {
          title: "Acoustic Transceiver & Front-End Architecture",
          items: [
            "High-voltage pulse excitation circuitry designed for fast acoustic transducer firing.",
            "High-gain, ultra-low-noise analog receiving chain with precision bandpass filtering.",
            "High-speed ADC digitization and real-time echo time-of-flight acoustic caliper calculation."
          ]
        },
        {
          title: "Directional Compass & Magnetometer Interface",
          items: [
            "MAG610 3-axis magnetometer integration for toolface azimuth and borehole orientation tracking.",
            "Embedded calibration routine for compensating tool chassis magnetic distortion."
          ]
        },
        {
          title: "Downhole Ruggedization & Reliability",
          items: [
            "PCB layout and component selection rated for harsh shock, vibration, and thermal stress.",
            "Field testing and root-cause analysis for zero-lost-time operations."
          ]
        }
      ],
      images: [],
      actions: []
    },
    {
      "id": "elog-system",
      isOpenSource: false,
      typeBadgeText: "Private",
      typeBadgeClass: "badge-private",
      title: "ELOG System - Ultra-Low Power Mechanical Tool Tracker",
      cardTitle: "ELOG System",
      tag: "Embedded | IoT | Oct 2024",
      cardExcerpt:
        "Digital tracking platform for mechanical drilling tools, designed for ultra-low power operation and long-term field logging.",
      cardBullets: [
        "Ultra-low-power logging system targeting one-year battery life",
        "Accelerometer interface for inclination-based runtime detection",
        "Embedded sensing chain designed for harsh field conditions"
      ],
      hoverImage: "",
      description:
        "Autonomous digital tracking platform and environmental data logging system for downhole mechanical drilling tools. Designed from the ground up for ultra-low power consumption targeting more than one full year of continuous runtime on non-rechargeable battery packs.",
      specs: [
        { param: "Target Battery Life", value: "> 1 Year Autonomous Runtime", note: "Deep sleep duty cycling with sub-microamp standby current" },
        { param: "Motion & Runtime Detection", value: "3-Axis Accelerometer Interface", note: "Inclination and vibration-triggered dynamic wake-up" },
        { param: "Data Storage", value: "Non-Volatile Flash Memory", note: "High-density logging of tool vibration, shock, and runtime events" },
        { param: "Power Subsystem", value: "Ultra-Low Quiescent LDO & Regulators", note: "Power-gated sensors to prevent idle leakage" }
      ],
      features: [
        {
          title: "Ultra-Low Power Architecture",
          items: [
            "Duty-cycled sensing engine with hardware interrupt wake-up routines.",
            "Power-gated sensors to prevent parasitic current drain during inactive states.",
            "Sophisticated battery discharge profiling for reliable downhole estimation."
          ]
        },
        {
          title: "Sensor Integration & Detection",
          items: [
            "Accelerometer interface for orientation, tool rotation, and vibration tracking.",
            "Automated detection of mechanical tool engagement and operational runtime."
          ]
        }
      ],
      images: [],
      actions: []
    },
    {
      "id": "ev-fast-charger",
      isOpenSource: false,
      typeBadgeText: "Private",
      typeBadgeClass: "badge-private",
      title: "Smart EV DC Fast Charger System",
      cardTitle: "Smart EV DC Fast Charger",
      tag: "EV | Power Electronics | Aug 2023",
      cardExcerpt:
        "Graduation project covering full EV fast charger design, including AC-DC active rectifier and DC-DC converter control strategies.",
      cardBullets: [
        "Simulated Dual Active Bridge and LLC resonant converters",
        "Implemented cascaded loop control for LLC converters",
        "Designed battery charging control using a DAB converter"
      ],
      hoverImage: "",
      description:
        "Comprehensive electric vehicle DC fast charger power stage and control architecture, including active grid rectification and bidirectional DC-DC converter topologies for high-efficiency battery charging profiles with smart digital control.",
      specs: [
        { param: "Converter Topologies", value: "Dual Active Bridge (DAB) & LLC Resonant", note: "Zero Voltage Switching (ZVS) high-frequency operation" },
        { param: "Control Scheme", value: "Cascaded Loop Digital Control", note: "Constant Current / Constant Voltage (CC/CV) battery charging profiles" },
        { param: "Simulation & Modeling", value: "MATLAB Simulink & LTspice", note: "Full system closed-loop verification and transient simulation" },
        { param: "Key Milestones", value: "Graduation Project (Excellence)", note: "Faculty of Engineering, Alexandria University" }
      ],
      features: [
        {
          title: "Power Stage Topology & Resonant Conversion",
          items: [
            "Active front-end PFC rectifier for high power factor and minimal grid harmonic distortion.",
            "High-frequency isolated DC-DC resonant stage (LLC/DAB) for galvanic isolation and high power density.",
            "Zero-Voltage Switching (ZVS) across a wide load range to minimize switching losses."
          ]
        },
        {
          title: "Closed-Loop Control & Protection",
          items: [
            "Dual-loop digital PI control for seamless CC/CV transition during lithium-ion battery charge cycles.",
            "Hardware overcurrent, overvoltage, and thermal protection cutoff circuits."
          ]
        }
      ],
      images: [],
      actions: []
    }
  ],
  skills: [
    {
      category: "Design",
      tags: ["PCB Design", "Schematics", "High-Speed Design", "Signal Integrity", "EMI/EMC"]
    },
    {
      category: "EDA Tools",
      tags: ["Altium Designer", "KiCad", "ADS", "LTspice"]
    },
    {
      category: "Simulation",
      tags: ["MATLAB", "Simulink", "LTspice", "MBD"]
    },
    {
      category: "Programming",
      tags: ["C", "Modern C++", "Python", "Embedded C", "Qt"]
    },
    {
      category: "Embedded",
      tags: ["ATmega", "STM32", "TI C2000", "ARM", "RTOS"]
    },
    {
      category: "Power Electronics",
      tags: ["DC-DC Converters", "Gate Drivers", "EV Charging", "DAB", "LLC"]
    }
  ],
  education: {
    degree: "B.Sc. Electrical Power & Machines Engineering",
    institution: "Faculty of Engineering - Alexandria University",
    dates: "Sep 2019 - Jun 2024",
    gpa: "3.01",
    gpaScale: "CGPA / 4.0"
  },
  courses: [
    {
      id: "high-speed-digital-design",
      isCourse: true,
      isOpenSource: true,
      typeBadgeText: "Verified",
      typeBadgeClass: "badge-open-source",
      title: "High-Speed Digital Design Masterclass",
      cardTitle: "High-Speed Digital Design Masterclass",
      instructor: "Prof. Dr. Eric Bogatin",
      dates: "Apr 2026 - Present",
      type: "Online Masterclass",
      iconSrc: "Icons/The Engineering EEcosystem.png",
      iconDark: false,
      tag: "Signal Integrity | Eric Bogatin | Apr 2026",
      cardBullets: [
        "Identifying and solving noise, crosstalk, and power integrity issues",
        "Designing high-speed traces and board layers for impedance control",
        "Advanced modeling and measurements for timing and signal health"
      ],
      description:
        "Comprehensive 4-part masterclass led by Prof. Dr. Eric Bogatin covering high-speed transmission line fundamentals, return path continuity, differential pair routing, dielectric losses, crosstalk mitigation, and gigabit serial link design.",
      specs: [
        { param: "Instructor", value: "Prof. Dr. Eric Bogatin", note: "Signal Integrity Evangelist & Professor at CU Boulder" },
        { param: "Institution", value: "The Engineering EEcosystem", note: "Advanced Engineering Education Platform" },
        { param: "Scope & Series", value: "4-Part Comprehensive Masterclass", note: "Foundations, Single-Ended, Differential, Serial Links" },
        { param: "Core Engineering Domain", value: "Signal Integrity (SI) & Power Integrity (PI)", note: "High-frequency PCB stackup, impedance matching, EMC" }
      ],
      features: [
        {
          title: "Part 1: High-Speed Design Foundations",
          items: [
            "Bandwidth vs rise time relationships and lumped vs distributed circuit models.",
            "Characteristic impedance, return path continuity, and loop inductance control.",
            "Decoupling capacitor placement and PDN impedance optimization."
          ]
        },
        {
          title: "Part 2: Single-Ended Transmission Lines & Signal Behavior",
          items: [
            "Reflection noise, termination topologies (series, parallel, AC), and overshoot control.",
            "Microstrip and stripline impedance calculations and layer stackup rules.",
            "Dielectric constant (Dk) and dissipation factor (Df) high-frequency losses."
          ]
        },
        {
          title: "Part 3: Differential Pair Transmission Lines & Signals",
          items: [
            "Odd/even mode impedance, differential impedance (Zdiff), and common-mode conversion.",
            "Symmetric routing, intra-pair skew, and length matching constraints.",
            "Crosstalk minimization between adjacent high-speed differential pairs."
          ]
        },
        {
          title: "Part 4: High-Speed Serial Links",
          items: [
            "Eye diagram analysis, jitter decomposition (RJ, DJ, ISI), and BER targets.",
            "Loss compensation: Pre-emphasis, de-emphasis, and continuous-time linear equalization (CTLE).",
            "Via stubs, backdrilling, and high-speed connector breakouts."
          ]
        }
      ],
      images: [
        {
          src: "certificates/high_speed_digital_design.jpeg",
          caption: "Part 1: High-Speed Design Foundations — Prof. Dr. Eric Bogatin (The Engineering EEcosystem)",
          label: "Part 1"
        },
        {
          src: "certificates/high_speed_digital_design_2.jpeg",
          caption: "Part 2: Single-ended Transmission Lines & Signal Behavior — Prof. Dr. Eric Bogatin",
          label: "Part 2"
        },
        {
          src: "certificates/high_speed_digital_design_3.jpeg",
          caption: "Part 3: Differential Pair Transmission Lines and Signals — Prof. Dr. Eric Bogatin",
          label: "Part 3"
        },
        {
          src: "certificates/high_speed_digital_design_4_page-0001.jpg",
          caption: "Part 4: High-speed Serial Links — Prof. Dr. Eric Bogatin",
          label: "Part 4"
        }
      ],
      actions: [
        { label: "Download Certificate PDF", url: "certificates/high_speed_digital_design.pdf", isPrimary: true }
      ]
    },
    {
      id: "mixed-signal-hardware-design",
      isCourse: true,
      isOpenSource: true,
      hasProject: true,
      projectId: "mixed-signal-board",
      projectHoverImage: "Project/Mixed_Signal_Board_FEDEVEL_Course/Mixed_Signal_Board_FEDEVEL_Course_Front.png",
      typeBadgeText: "Verified",
      typeBadgeClass: "badge-open-source",
      title: "Mixed-Signal Hardware Design",
      cardTitle: "Mixed-Signal Hardware Design",
      instructor: "Philip Salmony",
      dates: "Jan 2026 - Feb 2026",
      type: "Online Course",
      iconSrc: "Icons/Fedevel.png",
      iconDark: true,
      tag: "PCB Design | FEDEVEL | Feb 2026",
      cardBullets: [
        "Full hardware life cycle from concept to manufacturing-ready prototypes",
        "4-layer board design integrating USB, MCUs, and switching converters",
        "High-precision analog filters, op-amps, and ADC/DAC interfaces"
      ],
      description:
        "Full hardware life cycle from concept to manufacturing-ready prototypes. Completed 4-layer mixed-signal board design integrating USB, microcontrollers, switching power converters, and high-precision analog sensing chains.",
      specs: [
        { param: "Instructor", value: "Philip Salmony", note: "Hardware Design Engineer & Educator" },
        { param: "Academy", value: "FEDEVEL Academy", note: "Professional Hardware Design Institution" },
        { param: "Board Architecture", value: "4-Layer Mixed-Signal Board", note: "Integrated digital MCU, USB, and precision analog frontend" },
        { param: "Design Tools", value: "Altium Designer", note: "Schematic capture, PCB layout, Gerber generation, and BOM management" }
      ],
      features: [
        {
          title: "Analog & Digital Partitioning",
          items: [
            "Proper ground plane management (star grounding & split ground planes with bridge routing).",
            "Minimizing digital switching noise coupling into sensitive analog sensor lines.",
            "Differential routing for precision ADC analog inputs and op-amp filters."
          ]
        },
        {
          title: "Power Supply & Converter Design",
          items: [
            "High-efficiency switching regulator layout with low-EMI switch node loops.",
            "Linear low-dropout (LDO) post-regulation for ultra-clean analog voltage rails.",
            "Input reverse-polarity protection, TVS surge clamping, and power sequencing."
          ]
        },
        {
          title: "Design for Manufacturing (DFM/DFA)",
          items: [
            "Generating IPC-compliant footprints, solder paste masks, and drill charts.",
            "BOM optimization and component lifecycle risk assessment.",
            "Automated test point placement and design for testability (DFT)."
          ]
        }
      ],
      images: [
        {
          src: "certificates/Mixed-Signal Hardware Design_page-0001.jpg",
          caption: "Mixed-Signal Hardware Design Certificate — FEDEVEL Academy (Philip Salmony)",
          label: "Certificate"
        }
      ],
      actions: [
        { label: "Download Certificate PDF", url: "certificates/Mixed-Signal Hardware Design.pdf", isPrimary: true }
      ]
    },
    {
      id: "mastering-embedded-systems",
      isCourse: true,
      isOpenSource: true,
      typeBadgeText: "Verified",
      typeBadgeClass: "badge-open-source",
      title: "Mastering Embedded Systems Diploma",
      cardTitle: "Mastering Embedded Systems Diploma",
      instructor: "Keroles Shenouda",
      dates: "Oct 2023 - Oct 2024",
      type: "Professional Diploma",
      iconSrc: "Icons/Learn_in_depth.png",
      iconDark: false,
      tag: "Embedded | Learn In Depth | Oct 2024",
      cardBullets: [
        "In-depth embedded C, ARM Cortex-M architecture, and MCU peripherals",
        "Hardware abstraction layers (HAL), device drivers, and FreeRTOS scheduling",
        "Communication protocols: UART, SPI, I2C, CAN, and hardware debugging"
      ],
      description:
        "Intensive embedded systems engineering diploma covering bare-metal firmware development, hardware abstraction layers (HAL), communication protocols (UART, SPI, I2C, CAN), RTOS scheduling, and MCU peripherals across ARM Cortex-M, STM32, and TI C2000.",
      specs: [
        { param: "Program", value: "Mastering Embedded Systems Diploma", note: "Comprehensive Embedded Engineering Curriculum" },
        { param: "Platform", value: "Learn In Depth", note: "Professional Embedded Systems Academy" },
        { param: "Target Architectures", value: "ARM Cortex-M (STM32), AVR (ATmega), TI C2000", note: "32-bit & 8-bit embedded architectures" },
        { param: "Core Languages", value: "C, Embedded C, Modern C++", note: "Low-level register programming & MISRA-C standards" }
      ],
      features: [
        {
          title: "Microcontroller Peripherals & Drivers",
          items: [
            "Developed bare-metal register-level drivers for GPIO, Timers, PWM, ADC, and NVIC.",
            "Implemented master/slave drivers for UART, SPI, and I2C communication protocols.",
            "CAN bus architecture, message filtering, and transceiver interfacing."
          ]
        },
        {
          title: "Real-Time Operating Systems (FreeRTOS)",
          items: [
            "Task creation, preemptive priority scheduling, and context switching.",
            "Inter-task communication using Queues, Semaphores, and Event Groups.",
            "Memory management, stack overflow protection, and priority inversion mitigation."
          ]
        },
        {
          title: "Hardware-Software Co-Design",
          items: [
            "Interfacing sensors, motor drivers, LCDs, and wireless transceivers.",
            "Low-power operating modes and sleep-state current optimization.",
            "Debugging with hardware oscilloscopes, logic analyzers, and SWD/JTAG debuggers."
          ]
        }
      ],
      images: [
        {
          src: "certificates/mastering-embedded-systems.jpeg",
          caption: "Mastering Embedded Systems Diploma Certificate — Learn In Depth",
          label: "Diploma"
        }
      ],
      actions: [
        { label: "Download Certificate PDF", url: "certificates/mastering-embedded-systems.pdf", isPrimary: true }
      ]
    },
    {
      id: "udemy-self-study",
      isCourse: true,
      isOpenSource: false,
      typeBadgeText: "Self-Study",
      typeBadgeClass: "badge-private",
      title: "Self-Study & Specialized Courses",
      cardTitle: "Self-Study & Specialized Courses",
      instructor: "Various Instructors",
      dates: "Ongoing",
      type: "Self-Paced Courses",
      iconSrc: "Icons/udemy.png",
      iconDark: false,
      tag: "Power Electronics | Embedded | Ongoing",
      cardBullets: [
        "DC-DC switch mode converter topologies, magnetics, and closed-loop control",
        "Model-Based Development (MBD) with MATLAB / Simulink for automotive",
        "Modern C++ and Qt 6 GUI applications for hardware test automation"
      ],
      description:
        "Continuous self-directed learning and deep-dive technical courses spanning power electronics topologies, model-based development, and software tools.",
      specs: [
        { param: "Focus Areas", value: "Power Electronics & GUI Development", note: "Automotive MBD, Simulink, and Qt 6 C++" },
        { param: "Platforms", value: "Udemy & Professional Courses", note: "Continuous technical advancement" }
      ],
      features: [
        {
          title: "Power Electronics & Electrical Protection",
          items: [
            "Design and analysis of DC-DC switch-mode converters (Buck, Boost, Flyback, Full-Bridge).",
            "Transformer design, magnetic core selection, and high-frequency inductor winding.",
            "Electrical power system protection schemes, relays, and circuit breakers."
          ]
        },
        {
          title: "Model-Based Development (MBD) for Automotive",
          items: [
            "MATLAB / Simulink and Stateflow control algorithms.",
            "Auto-code generation for automotive ECUs and motor control loops.",
            "MIL / SIL verification and testing."
          ]
        },
        {
          title: "Qt 6 C++ GUI Development",
          items: [
            "Cross-platform desktop application development for hardware testing tools.",
            "Real-time telemetry plotting, serial/CAN communication GUI widgets.",
            "Multi-threading for asynchronous hardware data logging."
          ]
        }
      ],
      images: [],
      actions: []
    }
  ],
  theme: DEFAULT_THEME
};

// Global Active State
portfolioData = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
let projectsLookup = {};

function sanitizePortfolioData(data) {
  if (!data || typeof data !== "object") return false;
  let changed = false;

  if (data.theme && data.theme.preset && data.theme.preset !== "custom" && !THEME_PRESETS.some((p) => p.id === data.theme.preset)) {
    data.theme.preset = "astra";
    changed = true;
  }

  const stripDecor = (val) =>
    typeof val === "string" ? val.replace(/[\u2726\u2197]/g, "").replace(/\s{2,}/g, " ").trim() : val;

  [data.projects, data.courses].forEach((list) => {
    if (!Array.isArray(list)) return;
    list.forEach((item) => {
      if (item && typeof item.typeBadgeText === "string") {
        const cleanBadge = stripDecor(item.typeBadgeText);
        if (cleanBadge !== item.typeBadgeText) {
          item.typeBadgeText = cleanBadge;
          changed = true;
        }
      }
      if (item && Array.isArray(item.actions)) {
        item.actions.forEach((act) => {
          if (act && typeof act.label === "string") {
            const cleanLabel = stripDecor(act.label);
            if (cleanLabel !== act.label) {
              act.label = cleanLabel;
              changed = true;
            }
          }
        });
      }
    });
  });

  return changed;
}

// Load saved data or fetch from JSON
async function initPortfolioData() {
  const localSaved = localStorage.getItem("portfolio_data_override");
  if (localSaved) {
    try {
      portfolioData = JSON.parse(localSaved);
      let overrideChanged = sanitizePortfolioData(portfolioData);
      // Upgrade legacy v1-v4 theme overrides to v5 Astra Space while keeping user content edits
      if (!portfolioData.theme || (portfolioData.theme.version || 0) < 5) {
        portfolioData.theme = JSON.parse(JSON.stringify(DEFAULT_THEME));
        overrideChanged = true;
      }
      if (overrideChanged) {
        savePortfolioDataLocally();
      }
      // Auto-merge new projects from defaults if missing, and sync mixed-signal-board actions/images
      if (DEFAULT_PORTFOLIO_DATA.projects) {
        DEFAULT_PORTFOLIO_DATA.projects.forEach((dp) => {
          const existing = portfolioData.projects.find((p) => p.id === dp.id);
          if (!existing) {
            portfolioData.projects.push(JSON.parse(JSON.stringify(dp)));
          } else if (dp.id === "mixed-signal-board") {
            existing.images = JSON.parse(JSON.stringify(dp.images));
            existing.actions = JSON.parse(JSON.stringify(dp.actions));
          }
        });
      }
      // Auto-merge new courses or course project enhancements
      if (DEFAULT_PORTFOLIO_DATA.courses) {
        DEFAULT_PORTFOLIO_DATA.courses.forEach((dc) => {
          const existingCourse = portfolioData.courses.find((c) => c.id === dc.id);
          if (!existingCourse) {
            portfolioData.courses.push(JSON.parse(JSON.stringify(dc)));
          } else {
            if (dc.hasProject && !existingCourse.hasProject) {
              existingCourse.hasProject = dc.hasProject;
              existingCourse.projectId = dc.projectId;
              existingCourse.projectHoverImage = dc.projectHoverImage;
            }
          }
        });
      }
      applyCustomTheme();
      renderAll();
      return;
    } catch (e) {
      console.warn("Failed to parse local storage override, falling back to JSON / default", e);
    }
  }

  try {
    const res = await fetch(`data/portfolio-data.json?v=${Date.now()}`, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache"
      }
    });
    if (res.ok) {
      const data = await res.json();
      portfolioData = data;
      sanitizePortfolioData(portfolioData);
      if (!portfolioData.theme || (portfolioData.theme.version || 0) < 5) {
        portfolioData.theme = JSON.parse(JSON.stringify(DEFAULT_THEME));
      }
    }
  } catch (err) {
    console.info("Using embedded default portfolio data", err);
  }
  applyCustomTheme();
  renderAll();
}

function savePortfolioDataLocally() {
  localStorage.setItem("portfolio_data_override", JSON.stringify(portfolioData));
}

// ==========================================================================
// DYNAMIC DOM RENDER ENGINE
// ==========================================================================
let activeProjectFilter = "all";

function getProjectCategories(p) {
  const explicitMap = {
    "bldc-motor-driver": ["power", "pcb"],
    "mixed-signal-board": ["pcb"],
    "ev-fast-charger": ["power"],
    "ecco-lwd": ["downhole", "pcb"],
    "elog-system": ["downhole"]
  };
  if (explicitMap[p.id]) return explicitMap[p.id];

  const text = `${p.tag || ""} ${p.cardTitle || ""} ${p.title || ""} ${p.cardExcerpt || ""}`.toLowerCase();
  const cats = [];
  if (/(power|bldc|esc|charger|buck|boost|converter|dab|llc|motor|inverter)/.test(text)) cats.push("power");
  if (/(pcb|kicad|altium|mixed|layer|signal|adc|dac|stackup)/.test(text)) cats.push("pcb");
  if (/(oil|gas|lwd|downhole|sensing|iot|elog|ultrasonic|logging|magnetometer|drilling)/.test(text)) cats.push("downhole");
  return cats.length > 0 ? cats : ["pcb"];
}

function updateProjectFilterCounts() {
  const countEl = document.getElementById("countAll");
  if (countEl && portfolioData && portfolioData.projects) {
    countEl.textContent = String(portfolioData.projects.length);
  }
}

function applyProjectFilter(filter) {
  activeProjectFilter = filter || "all";
  document.querySelectorAll(".projects-toolbar .filter-pill").forEach((pill) => {
    const isActive = pill.getAttribute("data-filter") === activeProjectFilter;
    pill.classList.toggle("active", isActive);
    pill.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  document.querySelectorAll("#projects .project-card").forEach((card) => {
    const cats = (card.getAttribute("data-category") || "").split(/\s+/).filter(Boolean);
    const matches = activeProjectFilter === "all" || cats.includes(activeProjectFilter);
    card.classList.toggle("is-filtered-out", !matches);
    if (matches) card.classList.add("visible");
    card.setAttribute("aria-hidden", matches ? "false" : "true");
    card.tabIndex = matches ? 0 : -1;
  });
}

function initProjectFilters() {
  const toolbar = document.querySelector(".projects-toolbar");
  if (!toolbar) return;
  toolbar.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.onclick = () => {
      applyProjectFilter(pill.getAttribute("data-filter") || "all");
    };
  });
}

function renderAll() {
  buildProjectsLookup();
  renderHero();
  renderExperiences();
  renderProjects();
  renderSkills();
  renderEducation();
  renderCourses();
  updateProjectFilterCounts();
  initProjectFilters();
  applyProjectFilter(activeProjectFilter);
  initRevealObserver();
  attachCardClickHandlers();
}

function buildProjectsLookup() {
  projectsLookup = {};
  if (portfolioData.projects) {
    portfolioData.projects.forEach((p) => {
      projectsLookup[p.id] = p;
    });
  }
  if (portfolioData.courses) {
    portfolioData.courses.forEach((c) => {
      projectsLookup[c.id] = c;
    });
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHero() {
  const h = portfolioData.hero;
  if (!h) return;

  const eyebrowEl = document.querySelector("#hero .eyebrow");
  if (eyebrowEl && h.eyebrow) eyebrowEl.textContent = h.eyebrow;

  const titleEl = document.querySelector(".hero-copy h1");
  if (titleEl && h.title) {
    titleEl.textContent = h.title;
  }

  const descEl = document.querySelector(".hero-copy .hero-desc");
  if (descEl && h.description) descEl.textContent = h.description;

  const emailLink = document.querySelector('.hero-actions a[href^="mailto:"]');
  if (emailLink && h.email) emailLink.setAttribute("href", `mailto:${h.email}`);

  const linkedinLink = document.querySelector('.hero-actions a[href*="linkedin.com"]');
  if (linkedinLink && h.linkedin) linkedinLink.setAttribute("href", h.linkedin);

  const githubLink = document.querySelector('.hero-actions a[href*="github.com"]');
  if (githubLink && h.github) githubLink.setAttribute("href", h.github);

  const signalStrip = document.querySelector(".signal-strip");
  if (signalStrip && h.signals && h.signals.length > 0) {
    signalStrip.innerHTML = h.signals.map((s) => `<span>${escapeHtml(s)}</span>`).join("");
  }

  const profileStatus = document.querySelector("#hero .profile-status");
  if (profileStatus && h.status) {
    profileStatus.innerHTML = `<span class="status-dot"></span>${escapeHtml(h.status)}`;
  }

  const heroProfileImg = document.getElementById("heroProfileImg") || document.querySelector(".profile-image img");
  if (heroProfileImg && h.avatar) {
    heroProfileImg.src = h.avatar;
  }

  const quickStatsEl = document.querySelector(".quick-stats");
  if (quickStatsEl && h.quickStats && h.quickStats.length > 0) {
    quickStatsEl.innerHTML = h.quickStats
      .map(
        (st) => `
      <div>
        <dt>${escapeHtml(st.label)}</dt>
        <dd>${escapeHtml(st.value)}</dd>
      </div>
    `
      )
      .join("");
  }
}

function renderExperiences() {
  const container = document.querySelector("#experience .timeline");
  if (!container || !portfolioData.experiences) return;

  container.innerHTML = portfolioData.experiences
    .map(
      (exp, idx) => `
    <article class="timeline-item spotlight-card reveal" data-exp-id="${exp.id}">
      <div class="timeline-meta">
        <span class="timeline-index">[${idx < 9 ? "0" : ""}${idx + 1}]</span>
        <span class="timeline-dates">${exp.dates}</span>
        <span class="timeline-loc">${exp.location}</span>
      </div>
      <div class="timeline-body">
        <div class="timeline-node" aria-hidden="true"></div>
        <h3>${exp.role}</h3>
        <p class="company">${exp.company}</p>
        <ul>
          ${(exp.bullets || []).map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    </article>
  `
    )
    .join("");
}

function getSystemVisualSvg(projectId) {
  if (projectId === "ecco-lwd") {
    return `
      <svg class="sys-svg sys-sonar" viewBox="0 0 220 72" fill="none" aria-hidden="true">
        <circle class="sonar-core" cx="38" cy="36" r="5"/>
        <circle class="sonar-ring r1" cx="38" cy="36" r="14"/>
        <circle class="sonar-ring r2" cx="38" cy="36" r="26"/>
        <circle class="sonar-ring r3" cx="38" cy="36" r="38"/>
        <path class="sonar-echo" d="M84 36 H112 L120 14 L128 56 L136 22 L144 44 L152 36 H210" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  if (projectId === "elog-system") {
    return `
      <svg class="sys-svg sys-ulp" viewBox="0 0 220 72" fill="none" aria-hidden="true">
        <line x1="10" y1="54" x2="210" y2="54" class="ulp-baseline" stroke-width="1" stroke-dasharray="3 4"/>
        <path class="ulp-pulse" d="M12 54 H58 L64 20 L70 54 H126 L132 16 L138 54 H192 L198 28 L208 54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="ulp-dot" cx="64" cy="20" r="3"/>
        <circle class="ulp-dot" cx="132" cy="16" r="3"/>
      </svg>
    `;
  }
  if (projectId === "ev-fast-charger") {
    return `
      <svg class="sys-svg sys-zvs" viewBox="0 0 220 72" fill="none" aria-hidden="true">
        <path class="zvs-wave-bg" d="M10 36 Q 35 8, 60 36 T 110 36 T 160 36 T 210 36" stroke-width="1.6" stroke-dasharray="4 4"/>
        <path class="zvs-wave-fg" d="M10 36 Q 35 64, 60 36 T 110 36 T 160 36 T 210 36" stroke-width="2.1" stroke-linecap="round"/>
        <rect x="96" y="14" width="28" height="44" rx="5" class="zvs-iso-box" stroke-width="1.2"/>
      </svg>
    `;
  }
  return `
    <svg class="sys-svg sys-ulp" viewBox="0 0 220 72" fill="none" aria-hidden="true">
      <path class="ulp-pulse" d="M12 36 H60 L72 16 L84 56 L96 22 L108 48 L120 36 H208" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

function renderProjects() {
  const container = document.querySelector("#projects .projects-grid");
  if (!container || !portfolioData.projects) return;

  const displayProjects = [...portfolioData.projects].sort((a, b) => {
    const aHasImg = Boolean(a.hoverImage || (a.images && a.images.length > 0));
    const bHasImg = Boolean(b.hoverImage || (b.images && b.images.length > 0));
    return Number(bHasImg) - Number(aHasImg);
  });

  let visualIdx = 0;

  container.innerHTML = displayProjects
    .map((p) => {
      const cats = getProjectCategories(p).join(" ");
      const badgeHtml = p.typeBadgeText
        ? `<span class="project-card-badge ${p.typeBadgeClass || (p.isOpenSource ? "badge-open-source" : "badge-private")}">${p.typeBadgeText}</span>`
        : "";

      const primaryImg = p.hoverImage || (p.images && p.images[0] ? p.images[0].src : "");
      const hasVisual = Boolean(primaryImg);
      const specChipsHtml = (p.specs || [])
        .slice(0, 4)
        .map(
          (s) =>
            `<span class="spec-chip"><strong>${s.param}:</strong> ${s.value}</span>`
        )
        .join("");

      if (hasVisual) {
        const reversedClass = visualIdx % 2 === 1 ? " is-reversed" : "";
        visualIdx++;
        const layerBtnsHtml =
          p.images && p.images.length > 1
            ? `<div class="project-layer-switch" role="group" aria-label="Switch PCB layer render">
                ${p.images
                  .map(
                    (img, i) =>
                      `<button type="button" class="layer-switch-btn ${i === 0 ? "active" : ""}" data-action="switch-card-img" data-img-src="${img.src}" data-img-alt="${img.caption || p.cardTitle || p.title}">${img.label || `View ${i + 1}`}</button>`
                  )
                  .join("")}
              </div>`
            : "";

        return `
        <article class="project-card project-card-featured spotlight-card${reversedClass} reveal" data-project-id="${p.id}" data-category="${cats}" tabindex="0" role="button"
          aria-label="View ${p.cardTitle || p.title} technical specs and 3D renders">
          <div class="project-visual-bay">
            <div class="visual-bay-glow" aria-hidden="true"></div>
            <img src="${primaryImg}" alt="${p.cardTitle || p.title} 3D PCB Render" class="project-3d-render" loading="lazy">
            ${layerBtnsHtml}
          </div>

          <div class="project-card-inner">
            <div class="project-card-header">
              <p class="project-tag">${p.tag || ""}</p>
              ${badgeHtml}
            </div>
            <h3>${p.cardTitle || p.title}</h3>
            <p>${p.cardExcerpt || p.description || ""}</p>
            ${specChipsHtml ? `<div class="project-spec-chips">${specChipsHtml}</div>` : ""}
            <ul>
              ${(p.cardBullets || []).map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="project-card-footer">
              <span class="project-explore-cta">
                <span>Explore Specs &amp; Renders</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </span>
            </div>
          </div>
        </article>
      `;
      }

      const telemetryCellsHtml = (p.specs || [])
        .slice(0, 4)
        .map(
          (s) => `
          <div class="telemetry-cell">
            <span class="telemetry-param">${s.param}</span>
            <strong class="telemetry-val">${s.value}</strong>
          </div>
        `
        )
        .join("");

      return `
      <article class="project-card project-card-system spotlight-card reveal" data-project-id="${p.id}" data-category="${cats}" tabindex="0" role="button"
        aria-label="View ${p.cardTitle || p.title} technical specs">
        <div class="project-system-visual">
          ${getSystemVisualSvg(p.id)}
        </div>

        <div class="project-card-inner">
          <div class="project-card-header">
            <p class="project-tag">${p.tag || ""}</p>
            ${badgeHtml}
          </div>
          <h3>${p.cardTitle || p.title}</h3>
          <p>${p.cardExcerpt || p.description || ""}</p>
          <div class="telemetry-grid">
            ${telemetryCellsHtml}
          </div>
          <ul>
            ${(p.cardBullets || []).map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="project-card-footer">
            <span class="project-explore-cta">
              <span>Deep Dive</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </span>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

function getSkillCategoryIcon(category) {
  const c = String(category || "").toLowerCase();
  if (c.includes("eda")) {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`;
  }
  if (c.includes("sim")) {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`;
  }
  if (c.includes("program")) {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
  }
  if (c.includes("embed")) {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/></svg>`;
  }
  if (c.includes("power")) {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
  }
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
}

function renderSkills() {
  const container = document.querySelector("#skills .skills-grid");
  if (!container || !portfolioData.skills) return;

  container.innerHTML = portfolioData.skills
    .map(
      (s) => `
    <article class="skill-group spotlight-card reveal">
      <div class="skill-group-header">
        <span class="skill-icon-wrap">${getSkillCategoryIcon(s.category)}</span>
        <h3>${s.category}</h3>
      </div>
      <div class="skill-tags">
        ${(s.tags || []).map((t) => `<span>${t}</span>`).join("")}
      </div>
    </article>
  `
    )
    .join("");
}

function renderEducation() {
  const container = document.querySelector("#education .education-card");
  const ed = portfolioData.education;
  if (!container || !ed) return;

  container.innerHTML = `
    <div class="education-main">
      <span class="education-badge">B.Sc. Engineering</span>
      <h3>${ed.degree}</h3>
      <p>${ed.institution}</p>
      <span>${ed.dates}</span>
    </div>
    <div class="gpa-box">
      <strong>${ed.gpa}</strong>
      <span>${ed.gpaScale || "CGPA / 4.0"}</span>
    </div>
  `;
}

function renderCourses() {
  const container = document.querySelector("#courses .courses-list");
  if (!container || !portfolioData.courses) return;

  container.innerHTML = portfolioData.courses
    .map((c) => {
      const badgeHtml = c.typeBadgeText
        ? `<span class="project-card-badge ${c.typeBadgeClass || "badge-open-source"}">${c.typeBadgeText}</span>`
        : "";

      const iconClass = c.iconDark ? "course-icon course-icon-dark" : "course-icon";
      const iconHtml = c.iconSrc
        ? `<div class="${iconClass}"><img src="${c.iconSrc}" alt="${c.cardTitle || c.title}" loading="lazy"></div>`
        : "";

      const subtitle = [c.instructor, c.dates, c.type].filter(Boolean).join(" | ");
      const hasCert = Boolean(c.images && c.images.length > 0);
      const hasProj = Boolean(c.hasProject || c.projectId);
      const certBtnLabel = c.images && c.images.length > 1 ? `View Certificates (${c.images.length})` : "View Certificate";
      const certThumbHtml = hasCert
        ? `<div class="course-cert-thumb" data-action="view-cert" data-course-id="${c.id}" role="button" tabindex="0" aria-label="View ${escapeHtml(c.cardTitle || c.title)} full certificate">
            <img src="${c.images[0].src}" alt="${escapeHtml(c.cardTitle || c.title)} Certificate" loading="lazy">
          </div>`
        : "";

      if (hasProj) {
        const previewVisualHtml = hasCert
          ? certThumbHtml
          : c.projectHoverImage
          ? `<div class="course-pcb-mini-stage">
              <img src="${c.projectHoverImage}" alt="${escapeHtml(c.cardTitle || c.title)} PCB Front 3D View" class="course-pcb-mini-img" loading="lazy">
            </div>`
          : "";

        return `
        <article class="course-card course-card-with-project spotlight-card reveal" data-course-id="${c.id}" tabindex="0" role="button"
          aria-label="View ${escapeHtml(c.cardTitle || c.title)} certificate and PCB project">
          <div class="course-card-inner">
            <div class="course-top">
              ${iconHtml}
              <div class="course-info">
                <div class="course-header-row">
                  <h3>${c.cardTitle || c.title}</h3>
                  ${badgeHtml}
                </div>
                <p>${subtitle}</p>
              </div>
            </div>
            <ul class="course-bullets">
              ${(c.cardBullets || []).map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </div>

          <div class="course-action-dock course-action-dock-dual">
            ${previewVisualHtml}
            <div class="course-dock-buttons">
              <button type="button" class="course-dock-btn course-dock-btn-cert" data-action="view-cert" data-course-id="${c.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                <span>${certBtnLabel}</span>
              </button>
              <button type="button" class="course-dock-btn course-dock-btn-primary" data-action="explore-project" data-project-id="${c.projectId || c.id}">
                <span>Explore 4-Layer PCB</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
      }

      return `
      <article class="course-card spotlight-card reveal" data-course-id="${c.id}" tabindex="0" role="button"
        aria-label="View ${escapeHtml(c.cardTitle || c.title)} certificate popup">
        <div class="course-card-inner">
          <div class="course-top">
            ${iconHtml}
            <div class="course-info">
              <div class="course-header-row">
                <h3>${c.cardTitle || c.title}</h3>
                ${badgeHtml}
              </div>
              <p>${subtitle}</p>
            </div>
          </div>
          <ul class="course-bullets">
            ${(c.cardBullets || []).map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>

        <div class="course-action-dock">
          ${certThumbHtml}
          <button type="button" class="course-dock-btn course-dock-btn-primary" data-action="view-cert" data-course-id="${c.id}">
            <span>${hasCert ? certBtnLabel : "Explore Syllabus"}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

// ==========================================================================
// DYNAMIC MODAL DIALOG CONTROLLER (Projects & Courses)
// ==========================================================================
const modalOverlay = document.getElementById("projectModalOverlay");
const modalDialog = modalOverlay ? modalOverlay.querySelector(".project-modal-dialog") : null;
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalProjectTag = document.getElementById("modalProjectTag");
const modalTypeBadge = document.getElementById("modalTypeBadge");
const modalProjectTitle = document.getElementById("modalProjectTitle");
const modalProjectDesc = document.getElementById("modalProjectDesc");
const modalSpecsHeading = document.getElementById("modalSpecsHeading");
const modalSpecsTableBody = document.getElementById("modalSpecsTableBody");
const modalSpecsSection = document.getElementById("modalSpecsSection");
const modalFeaturesHeading = document.getElementById("modalFeaturesHeading");
const modalFeaturesSection = document.getElementById("modalFeaturesSection");
const modalFeaturesList = document.getElementById("modalFeaturesList");
const modalGalleryBadge = document.getElementById("modalGalleryBadge");
const modalActions = document.getElementById("modalActions");
const modalGalleryActions = document.getElementById("modalGalleryActions");
const modalMainImg = document.getElementById("modalMainImg");
const modalImgCaption = document.getElementById("modalImgCaption");
const modalThumbnails = document.getElementById("modalThumbnails");
const modalGalleryCount = document.getElementById("modalGalleryCount");

const modalImageWrapper = document.getElementById("modalImageWrapper");
const modalZoomBtn = document.getElementById("modalZoomBtn");

let currentProjectImages = [];
let currentImageIndex = 0;

const ZOOM_IN_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>`;
const ZOOM_OUT_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>`;

function resetModalZoom() {
  if (!modalImageWrapper || !modalMainImg) return;
  modalImageWrapper.classList.remove("is-zoomed");
  modalMainImg.style.transformOrigin = "50% 50%";
  if (modalZoomBtn) {
    modalZoomBtn.setAttribute("aria-pressed", "false");
    modalZoomBtn.innerHTML = `${ZOOM_IN_ICON_SVG}<span>Click image to zoom (2.2×)</span>`;
  }
}

function toggleModalZoom() {
  if (!modalImageWrapper || !modalMainImg) return;
  const zoomed = modalImageWrapper.classList.toggle("is-zoomed");
  if (!zoomed) {
    modalMainImg.style.transformOrigin = "50% 50%";
  }
  if (modalZoomBtn) {
    modalZoomBtn.setAttribute("aria-pressed", zoomed ? "true" : "false");
    modalZoomBtn.innerHTML = zoomed
      ? `${ZOOM_OUT_ICON_SVG}<span>Reset Zoom (1×)</span>`
      : `${ZOOM_IN_ICON_SVG}<span>Click image to zoom (2.2×)</span>`;
  }
}

function initModalZoom() {
  if (modalZoomBtn) {
    modalZoomBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleModalZoom();
    });
  }
  if (modalMainImg) {
    modalMainImg.addEventListener("click", () => {
      toggleModalZoom();
    });
  }
  if (modalImageWrapper && modalMainImg) {
    modalImageWrapper.addEventListener("mousemove", (e) => {
      if (!modalImageWrapper.classList.contains("is-zoomed")) return;
      const rect = modalMainImg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      modalMainImg.style.transformOrigin = `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
    });
  }
}

function setModalImage(index) {
  if (!currentProjectImages || currentProjectImages.length === 0 || !modalMainImg) return;
  resetModalZoom();
  currentImageIndex = (index + currentProjectImages.length) % currentProjectImages.length;
  const currentImg = currentProjectImages[currentImageIndex];

  modalMainImg.style.opacity = "0";
  setTimeout(() => {
    modalMainImg.src = currentImg.src;
    modalMainImg.alt = currentImg.caption || "Image Preview";
    if (modalImgCaption) modalImgCaption.textContent = currentImg.caption || "";
    if (modalGalleryCount) {
      modalGalleryCount.textContent =
        currentProjectImages.length > 1
          ? `${currentImageIndex + 1} / ${currentProjectImages.length}`
          : modalDialog && modalDialog.classList.contains("modal-mode-certificate")
          ? "Verified"
          : `1 / 1`;
    }
    modalMainImg.style.opacity = "1";
  }, 120);

  if (modalThumbnails) {
    const thumbs = modalThumbnails.querySelectorAll(".modal-thumb-btn");
    thumbs.forEach((btn, i) => {
      btn.classList.toggle("active", i === currentImageIndex);
    });
  }
}

function openProjectModal(projectId) {
  const project = projectsLookup[projectId];
  if (!project || !modalDialog || !modalOverlay) return;

  resetModalZoom();
  const isCertOnly = project.isCourse && project.images && project.images.length > 0;
  const hasGalleryImages = Boolean(project.images && project.images.length > 0);

  if (isCertOnly) {
    modalDialog.className = "project-modal-dialog modal-mode-certificate";
    if (modalGalleryBadge) modalGalleryBadge.textContent = project.title;
    if (modalGalleryCount) modalGalleryCount.textContent = project.typeBadgeText || "Verified";
  } else if (project.isOpenSource || hasGalleryImages) {
    modalDialog.className = "project-modal-dialog modal-mode-opensource";
    if (modalGalleryBadge) modalGalleryBadge.textContent = "Hardware Visuals";
  } else {
    modalDialog.className = "project-modal-dialog modal-mode-proprietary";
  }

  if (modalSpecsHeading) {
    modalSpecsHeading.textContent = project.isCourse ? "Credential & Verification" : "Technical Specifications";
  }
  if (modalFeaturesHeading) {
    modalFeaturesHeading.textContent = project.isCourse ? "Syllabus & Core Competencies" : "Key Hardware Features";
  }

  if (modalProjectTag) {
    modalProjectTag.textContent = project.tag || (project.isCourse ? "Course & Certification" : "Hardware Project");
  }

  if (modalTypeBadge) {
    if (project.typeBadgeText) {
      modalTypeBadge.style.display = "inline-flex";
      modalTypeBadge.textContent = project.typeBadgeText;
      modalTypeBadge.className = `modal-type-badge ${project.typeBadgeClass || ""}`;
    } else {
      modalTypeBadge.style.display = "none";
    }
  }

  if (modalProjectTitle) modalProjectTitle.textContent = project.title || "Details";
  if (modalProjectDesc) modalProjectDesc.textContent = project.description || "";

  // Render Specifications Table
  if (project.specs && project.specs.length > 0 && !isCertOnly) {
    if (modalSpecsSection) modalSpecsSection.style.display = "flex";
    if (modalSpecsTableBody) {
      modalSpecsTableBody.innerHTML = project.specs
        .map(
          (s) => `
        <tr>
          <td class="modal-specs-param">${s.param}</td>
          <td class="modal-specs-value">
            ${s.value}
            ${s.note ? `<small>${s.note}</small>` : ""}
          </td>
        </tr>
      `
        )
        .join("");
    }
  } else {
    if (modalSpecsSection) modalSpecsSection.style.display = "none";
  }

  // Render Features / Topics List
  if (project.features && project.features.length > 0 && !isCertOnly) {
    if (modalFeaturesSection) modalFeaturesSection.style.display = "flex";
    if (modalFeaturesList) {
      modalFeaturesList.innerHTML = project.features
        .map(
          (f) => `
        <div class="modal-feature-item">
          <div class="modal-feature-title">${f.title}</div>
          <ul>
            ${(f.items || []).map((it) => `<li>${it}</li>`).join("")}
          </ul>
        </div>
      `
        )
        .join("");
    }
  } else {
    if (modalFeaturesSection) modalFeaturesSection.style.display = "none";
  }

  // Render Actions
  if (isCertOnly) {
    if (modalActions) {
      modalActions.style.display = "none";
      modalActions.innerHTML = "";
    }
    if (modalGalleryActions) {
      if (project.actions && project.actions.length > 0) {
        modalGalleryActions.style.display = "flex";
        modalGalleryActions.innerHTML = project.actions
          .map(
            (a) => `
            <a href="${a.url}" target="_blank" rel="noreferrer" class="modal-github-btn">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="12" y2="18"></line><line x1="15" y1="15" x2="12" y2="18"></line></svg>
              <span>${a.label}</span>
            </a>
          `
          )
          .join("");
      } else {
        modalGalleryActions.style.display = "none";
        modalGalleryActions.innerHTML = "";
      }
    }
  } else {
    if (modalGalleryActions) {
      modalGalleryActions.style.display = "none";
      modalGalleryActions.innerHTML = "";
    }
    if (project.actions && project.actions.length > 0) {
      if (modalActions) {
        modalActions.style.display = "flex";
        modalActions.innerHTML = project.actions
          .map((a) => {
            let iconSvg = "";
            const urlLower = (a.url || "").toLowerCase();
            const labelLower = (a.label || "").toLowerCase();
            if (urlLower.includes("github.com") && !labelLower.includes("readme")) {
              iconSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;
            } else if (urlLower.includes(".pdf") || labelLower.includes("pdf") || labelLower.includes("certificate")) {
              iconSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="12" y2="18"></line><line x1="15" y1="15" x2="12" y2="18"></line></svg>`;
            } else if (labelLower.includes("readme") || labelLower.includes("doc")) {
              iconSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`;
            } else {
              iconSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
            }
            return `
            <a href="${a.url}" target="_blank" rel="noreferrer" class="${a.isPrimary ? "modal-github-btn" : "modal-secondary-btn"}">
              ${iconSvg}
              <span>${a.label}</span>
            </a>
          `;
          })
          .join("");
      }
    } else {
      if (modalActions) {
        modalActions.style.display = "none";
        modalActions.innerHTML = "";
      }
    }
  }

  // Render Images
  currentProjectImages = project.images || [];
  currentImageIndex = 0;

  if ((project.isOpenSource || isCertOnly) && currentProjectImages.length > 0 && modalMainImg) {
    modalMainImg.src = currentProjectImages[0].src;
    modalMainImg.alt = currentProjectImages[0].caption || "Image Preview";
    if (modalImgCaption) modalImgCaption.textContent = currentProjectImages[0].caption || "";
    if (modalGalleryCount) {
      modalGalleryCount.textContent =
        currentProjectImages.length > 1
          ? `1 / ${currentProjectImages.length}`
          : isCertOnly
          ? project.typeBadgeText || "Verified"
          : `1 / 1`;
    }

    if (modalThumbnails) {
      if (currentProjectImages.length > 1) {
        modalThumbnails.style.display = "grid";
        modalThumbnails.innerHTML = currentProjectImages
          .map(
            (img, i) => `
            <button type="button" class="modal-thumb-btn ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="View ${img.label}">
              <img src="${img.src}" alt="${img.label}">
              <span>${img.label}</span>
            </button>
          `
          )
          .join("");

        modalThumbnails.querySelectorAll(".modal-thumb-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-index"), 10);
            setModalImage(idx);
          });
        });
      } else {
        modalThumbnails.style.display = "none";
        modalThumbnails.innerHTML = "";
      }
    }
  }

  const detailsCol = modalDialog.querySelector(".modal-details-col");
  if (detailsCol) detailsCol.scrollTop = 0;

  document.body.classList.add("modal-open");
  modalOverlay.classList.add("active");
  modalOverlay.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  resetModalZoom();
  document.body.classList.remove("modal-open");
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
    modalOverlay.setAttribute("aria-hidden", "true");
  }
}

function attachCardClickHandlers() {
  document.querySelectorAll(".project-card[data-project-id], .course-card[data-course-id]").forEach((card) => {
    const cardId = card.getAttribute("data-project-id") || card.getAttribute("data-course-id");
    card.onclick = (e) => {
      if (e.target.closest("[data-action]")) return;
      openProjectModal(cardId);
    };
    card.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("[data-action]")) return;
        e.preventDefault();
        openProjectModal(cardId);
      }
    };
  });

  // Inline layer switcher for featured PCB cards (with 3D Y-axis board flip)
  document.querySelectorAll('.layer-switch-btn[data-action="switch-card-img"]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      const card = btn.closest(".project-card");
      if (!card) return;
      const img = card.querySelector(".project-3d-render");
      const nextSrc = btn.getAttribute("data-img-src");
      const nextAlt = btn.getAttribute("data-img-alt");
      if (img && nextSrc && !img.getAttribute("src").endsWith(nextSrc)) {
        img.classList.add("is-flipping");
        setTimeout(() => {
          img.src = nextSrc;
          if (nextAlt) img.alt = nextAlt;
        }, 160);
        setTimeout(() => {
          img.classList.remove("is-flipping");
        }, 380);
      }
      card.querySelectorAll('.layer-switch-btn[data-action="switch-card-img"]').forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
    };
  });

  // Dedicated button & certificate preview click handlers for course dock actions
  document.querySelectorAll(".course-dock-btn[data-action], .course-hover-btn[data-action], .course-cert-thumb[data-action]").forEach((el) => {
    const triggerCourseDockAction = (e) => {
      e.stopPropagation();
      e.preventDefault();
      const action = el.getAttribute("data-action");
      if (action === "view-cert") {
        const courseId = el.getAttribute("data-course-id");
        if (courseId) openProjectModal(courseId);
      } else if (action === "explore-project") {
        const projId = el.getAttribute("data-project-id");
        if (projId) openProjectModal(projId);
      }
    };
    el.onclick = triggerCourseDockAction;
    if (el.classList.contains("course-cert-thumb")) {
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          triggerCourseDockAction(e);
        }
      };
    }
  });
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
if (modalOverlay) {
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeProjectModal();
  });
}

window.addEventListener("keydown", (e) => {
  if (modalOverlay && modalOverlay.classList.contains("active")) {
    if (e.key === "Escape") closeProjectModal();
    else if (e.key === "ArrowRight" && currentProjectImages.length > 1) setModalImage(currentImageIndex + 1);
    else if (e.key === "ArrowLeft" && currentProjectImages.length > 1) setModalImage(currentImageIndex - 1);
  }
});

// ==========================================================================
// VISUAL ADMIN STUDIO CONTROLLER & CMS


// ==========================================================================
// ON-DEMAND ADMIN STUDIO LAZY LOADER
// (Loads admin.js and admin.css only when requested to keep visitor payload ultra-fast)
// ==========================================================================
let isAdminLoading = false;
let isAdminLoaded = false;

function loadAdminStudio(callback) {
  if (isAdminLoaded) {
    if (typeof callback === "function") callback();
    return;
  }
  if (isAdminLoading) {
    window.addEventListener("admin_studio_ready", () => {
      if (typeof callback === "function") callback();
    }, { once: true });
    return;
  }
  isAdminLoading = true;

  // 1. Inject admin.css
  if (!document.getElementById("admin-css-link")) {
    const link = document.createElement("link");
    link.id = "admin-css-link";
    link.rel = "stylesheet";
    link.href = "admin/admin.css";
    document.head.appendChild(link);
  }

  // 2. Inject admin.js
  if (!document.getElementById("admin-js-script")) {
    const script = document.createElement("script");
    script.id = "admin-js-script";
    script.src = "admin/admin.js";
    script.onload = () => {
      isAdminLoaded = true;
      isAdminLoading = false;
      window.dispatchEvent(new CustomEvent("admin_studio_ready"));
      if (typeof callback === "function") callback();
    };
    script.onerror = () => {
      isAdminLoading = false;
      console.error("Failed to load admin studio bundle.");
    };
    document.body.appendChild(script);
  }
}

// Attach Admin Triggers (Button, Shortcut, Triple-Click, URL)
function initAdminTriggers() {
  // 1. Admin Trigger Button in Footer
  const triggerBtn = document.getElementById("adminTriggerBtn");
  if (triggerBtn) {
    triggerBtn.onclick = (e) => {
      e.preventDefault();
      loadAdminStudio(() => {
        if (typeof window.openAdminPinModal === "function") window.openAdminPinModal();
      });
    };
  }

  // 2. Secret Triple-Click on Footer Copyright
  const footerCopyright = document.getElementById("footerCopyright");
  if (footerCopyright) {
    let secretClickCount = 0;
    let secretClickTimer = null;
    footerCopyright.style.cursor = "pointer";
    footerCopyright.onclick = () => {
      secretClickCount++;
      clearTimeout(secretClickTimer);
      if (secretClickCount >= 3) {
        secretClickCount = 0;
        loadAdminStudio(() => {
          if (typeof window.openAdminPinModal === "function") window.openAdminPinModal();
        });
      } else {
        secretClickTimer = setTimeout(() => {
          secretClickCount = 0;
        }, 700);
      }
    };
  }

  // 3. URL Parameter Trigger (?admin=1 or #admin)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has("admin") || urlParams.has("cms") || window.location.hash === "#admin") {
    setTimeout(() => {
      loadAdminStudio(() => {
        if (typeof window.openAdminPinModal === "function") window.openAdminPinModal();
      });
    }, 250);
  }
}

// 4. Keyboard Shortcut (Ctrl + Shift + A / Cmd + Shift + A)
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
    e.preventDefault();
    loadAdminStudio(() => {
      if (typeof window.toggleAdminStudio === "function") {
        window.toggleAdminStudio();
      } else if (typeof window.openAdminPinModal === "function") {
        window.openAdminPinModal();
      }
    });
  }
});

// ==========================================================================
// SCROLL PROGRESS BAR
// ==========================================================================
function initScrollProgress() {
  const bar = document.getElementById("scrollProgressBar");
  if (!bar) return;

  // Use native compositor CSS scroll-driven animation when supported
  if (typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline", "scroll()")) {
    return;
  }

  const update = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

// ==========================================================================
// GPU-ACCELERATED WEBGL + GLSL 3D SPIRAL GALAXY HERO
// ==========================================================================
function initInteractiveGalaxy() {
  const stage = document.getElementById("heroGalaxyStage");
  const canvas = document.getElementById("galaxyCanvas");
  if (!stage || !canvas) return;

  const glOpts = {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true
  };
  const gl = canvas.getContext("webgl", glOpts) || canvas.getContext("experimental-webgl", glOpts);

  if (!gl) {
    init2dGalaxyFallback(stage, canvas);
    return;
  }

  const vertSrc = `
    precision highp float;
    attribute float aRadius;
    attribute float aAngle;
    attribute float aHeight;
    attribute float aSpeed;
    attribute float aSize;
    attribute float aAlpha;
    attribute float aPhase;
    attribute vec3 aColor;
    attribute float aKind;

    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uDpr;
    uniform float uPitch;
    uniform float uYaw;
    uniform float uFov;
    uniform vec2 uPointer;
    uniform float uPointerActive;
    uniform float uIsLight;
    uniform float uMaxPt;
    uniform vec4 uRipples[4];

    varying vec3 vColor;
    varying float vAlpha;
    varying float vKind;

    void main() {
      float sx = 0.0;
      float sy = 0.0;
      float persp = 1.0;
      float boost = 1.0;

      if (aKind > 0.5 && aKind < 1.5) {
        // Distant background field stars (aRadius/aAngle store normalized screen coords 0..1)
        sx = aRadius * uResolution.x;
        sy = aAngle * uResolution.y;
      } else {
        float cx = uResolution.x * 0.5;
        float cy = uResolution.y * 0.48;
        float ang = aAngle + aSpeed * uTime;
        float x3 = cos(ang) * aRadius;
        float z3 = sin(ang) * aRadius;
        float y3 = aHeight;

        float cosY = cos(uYaw);
        float sinY = sin(uYaw);
        float cosP = cos(uPitch);
        float sinP = sin(uPitch);

        float x1 = x3 * cosY - z3 * sinY;
        float z1 = x3 * sinY + z3 * cosY;
        float y2 = y3 * cosP - z1 * sinP;
        float z2 = y3 * sinP + z1 * cosP;

        float depth = max(40.0, uFov + z2);
        persp = uFov / depth;
        sx = cx + x1 * persp;
        sy = cy + y2 * persp;

        if (aKind < 0.5 && uPointerActive > 0.5) {
          vec2 d = vec2(sx - uPointer.x, sy - uPointer.y);
          float distSq = dot(d, d);
          float lensR = 148.0;
          if (distSq < lensR * lensR && distSq > 1.0) {
            float dist = sqrt(distSq);
            float factor = 1.0 - dist / lensR;
            float push = factor * factor * 16.0;
            sx += (d.x / dist) * push;
            sy += (d.y / dist) * push;
            boost += factor * 0.75;
          }
        }

        if (aKind < 0.5) {
          for (int i = 0; i < 4; i++) {
            vec4 rp = uRipples[i];
            if (rp.w > 0.01) {
              vec2 rd = vec2(sx - rp.x, sy - rp.y);
              float rDist = length(rd);
              float band = abs(rDist - rp.z);
              if (band < 54.0 && rDist > 1.0) {
                float wave = (1.0 - band / 54.0) * rp.w;
                sx += (rd.x / rDist) * wave * 14.0;
                sy += (rd.y / rDist) * wave * 14.0;
                boost += wave * 1.15;
              }
            }
          }
        }
      }

      float ndcX = (sx / uResolution.x) * 2.0 - 1.0;
      float ndcY = 1.0 - (sy / uResolution.y) * 2.0;
      gl_Position = vec4(ndcX, ndcY, 0.0, 1.0);

      float twinkle = 0.78 + 0.22 * sin(uTime * (0.9 + mod(aPhase, 1.5)) + aPhase);
      if (aKind > 1.5) twinkle = 0.92 + 0.08 * sin(uTime * 1.3 + aPhase);

      float pt = aSize * persp * uDpr * (1.0 + (boost - 1.0) * 0.35);
      if (aKind > 2.5) {
        pt = aSize * uDpr * (0.94 + 0.06 * sin(uTime * 1.4));
      }
      gl_PointSize = clamp(pt, 1.2, uMaxPt);

      // Soft bottom/top edge fade so display text & header remain razor-sharp
      float bottomFade = 1.0 - smoothstep(uResolution.y * 0.74, uResolution.y * 0.98, sy);
      float topFade = smoothstep(0.0, uResolution.y * 0.08, sy);
      float edgeFade = bottomFade * topFade;

      if (uIsLight > 0.5) {
        vec3 deepBlue = vec3(0.09, 0.24, 0.46);
        vec3 midBlue = vec3(0.17, 0.40, 0.77);
        float lum = dot(aColor, vec3(0.299, 0.587, 0.114));
        vColor = mix(midBlue, deepBlue, clamp(lum, 0.0, 1.0));
        float lightScale = aKind > 1.5 ? 0.42 : 0.72;
        vAlpha = clamp(aAlpha * twinkle * boost * edgeFade * lightScale, 0.0, 1.0);
      } else {
        vColor = aColor;
        vAlpha = clamp(aAlpha * twinkle * boost * edgeFade, 0.0, 1.0);
      }
      vKind = aKind;
    }
  `;

  const fragSrc = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif

    varying vec3 vColor;
    varying float vAlpha;
    varying float vKind;

    void main() {
      vec2 uv = gl_PointCoord - 0.5;
      float d = length(uv) * 2.0;
      if (d > 1.0) discard;

      float intensity = 0.0;
      if (vKind > 2.5) {
        // Galactic core starburst + soft 4-point diffraction spikes
        float core = exp(-d * d * 22.0);
        float halo = exp(-d * d * 4.5) * 0.55;
        float hSpike = exp(-abs(uv.y) * 44.0) * exp(-abs(uv.x) * 4.2) * 0.75;
        float vSpike = exp(-abs(uv.x) * 44.0) * exp(-abs(uv.y) * 5.0) * 0.65;
        intensity = clamp(core + halo + hSpike + vSpike, 0.0, 1.0);
      } else if (vKind > 1.5) {
        // Volumetric nebula cloud puff
        intensity = pow(max(0.0, 1.0 - d), 2.35);
      } else {
        // Anti-aliased star Airy disk
        float airy = exp(-d * d * 7.5);
        float pin = exp(-d * d * 24.0) * 0.75;
        intensity = clamp(airy * 0.72 + pin, 0.0, 1.0);
      }

      gl_FragColor = vec4(vColor, vAlpha * intensity);
    }
  `;

  const compileShader = (type, src) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("Galaxy shader compile failed:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compileShader(gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl.FRAGMENT_SHADER, fragSrc);
  const program = gl.createProgram();
  if (!vs || !fs || !program) {
    init2dGalaxyFallback(stage, canvas);
    return;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Galaxy program link failed:", gl.getProgramInfoLog(program));
    init2dGalaxyFallback(stage, canvas);
    return;
  }
  gl.useProgram(program);

  const ptRange = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
  const maxPointSize = ptRange && ptRange[1] ? Math.min(260, ptRange[1]) : 64;

  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);

  const STRIDE = 11 * 4;
  const bindAttr = (name, size, offsetFloats) => {
    const loc = gl.getAttribLocation(program, name);
    if (loc >= 0) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE, offsetFloats * 4);
    }
  };
  bindAttr("aRadius", 1, 0);
  bindAttr("aAngle", 1, 1);
  bindAttr("aHeight", 1, 2);
  bindAttr("aSpeed", 1, 3);
  bindAttr("aSize", 1, 4);
  bindAttr("aAlpha", 1, 5);
  bindAttr("aPhase", 1, 6);
  bindAttr("aColor", 3, 7);
  bindAttr("aKind", 1, 10);

  const uTime = gl.getUniformLocation(program, "uTime");
  const uResolution = gl.getUniformLocation(program, "uResolution");
  const uDpr = gl.getUniformLocation(program, "uDpr");
  const uPitch = gl.getUniformLocation(program, "uPitch");
  const uYaw = gl.getUniformLocation(program, "uYaw");
  const uFov = gl.getUniformLocation(program, "uFov");
  const uPointer = gl.getUniformLocation(program, "uPointer");
  const uPointerActive = gl.getUniformLocation(program, "uPointerActive");
  const uIsLight = gl.getUniformLocation(program, "uIsLight");
  const uMaxPt = gl.getUniformLocation(program, "uMaxPt");
  const uRipples = [
    gl.getUniformLocation(program, "uRipples[0]"),
    gl.getUniformLocation(program, "uRipples[1]"),
    gl.getUniformLocation(program, "uRipples[2]"),
    gl.getUniformLocation(program, "uRipples[3]")
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let vertexCount = 0;
  const ripples = [];

  const basePitch = 1.02;
  const baseYaw = -0.14;
  let pitch = basePitch;
  let yaw = baseYaw;
  let targetPitch = basePitch;
  let targetYaw = baseYaw;
  let pointerX = -9999;
  let pointerY = -9999;
  let pointerActive = 0;
  let isVisible = true;
  let rafId = null;
  let simTime = 0;
  let lastNow = performance.now();

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const randGauss = () => {
    const u1 = Math.max(1e-6, rand());
    const u2 = rand();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  function buildBuffer(w, h) {
    seed = 4219;
    const isMobile = w < 640;
    const starCount = isMobile ? 6000 : 14000;
    const puffCount = isMobile ? 16 : 24;
    const bgCount = isMobile ? 90 : 200;
    const coreCount = 2;
    vertexCount = starCount + puffCount + bgCount + coreCount;

    const data = new Float32Array(vertexCount * 11);
    const galaxyRadius = Math.max(220, Math.min(w * 0.45, h * 0.84));
    const arms = 3;
    const spiralTwist = 4.75;

    const coreColors = [
      [1.0, 1.0, 1.0],
      [1.0, 0.953, 0.863],
      [0.961, 0.788, 0.608]
    ];
    const armColors = [
      [0.91, 0.953, 0.996],
      [0.643, 0.804, 0.984],
      [0.325, 0.604, 0.973],
      [0.173, 0.404, 0.773],
      [0.388, 0.4, 0.945]
    ];

    let ptr = 0;
    const pushVertex = (r, ang, y, spd, sz, alp, ph, col, kind) => {
      data[ptr++] = r;
      data[ptr++] = ang;
      data[ptr++] = y;
      data[ptr++] = spd;
      data[ptr++] = sz;
      data[ptr++] = alp;
      data[ptr++] = ph;
      data[ptr++] = col[0];
      data[ptr++] = col[1];
      data[ptr++] = col[2];
      data[ptr++] = kind;
    };

    // 1. Volumetric nebula clouds along arms (drawn first)
    for (let i = 0; i < puffCount; i++) {
      const armIdx = i % arms;
      const rNorm = 0.16 + (i / puffCount) * 0.66;
      const ang = (armIdx * Math.PI * 2) / arms + rNorm * spiralTwist + (rand() - 0.5) * 0.24;
      const col = rNorm < 0.34 ? [0.643, 0.804, 0.984] : [0.22, 0.46, 0.85];
      pushVertex(
        rNorm * galaxyRadius,
        ang,
        (rand() - 0.5) * galaxyRadius * 0.025,
        0.048 / (0.24 + rNorm),
        galaxyRadius * (0.28 + rand() * 0.16),
        0.085,
        rand() * Math.PI * 2,
        col,
        2.0
      );
    }

    // 2. Distant background sky stars
    for (let i = 0; i < bgCount; i++) {
      pushVertex(
        rand(),
        rand(),
        0,
        0,
        1.4 + Math.pow(rand(), 2.4) * 2.6,
        0.2 + rand() * 0.5,
        rand() * Math.PI * 2,
        [0.86, 0.92, 1.0],
        1.0
      );
    }

    // 3. 14,000 / 6,000 3D Spiral Galaxy stars
    for (let i = 0; i < starCount; i++) {
      const isBulge = i < starCount * 0.18;
      let rNorm;
      let ang;
      let yOff;
      let col;

      if (isBulge) {
        rNorm = Math.pow(rand(), 1.9) * 0.28;
        ang = rand() * Math.PI * 2;
        yOff = randGauss() * 0.046 * (1 - rNorm * 1.4);
        col = coreColors[i % coreColors.length];
      } else {
        const armIdx = i % arms;
        rNorm = 0.06 + Math.pow(rand(), 1.1) * 0.94;
        const armBase = (armIdx * Math.PI * 2) / arms;
        const spread = (0.13 + rNorm * 0.34) * randGauss();
        ang = armBase + rNorm * spiralTwist + spread;
        yOff = randGauss() * (0.026 * (1 - rNorm * 0.55));
        if (rNorm < 0.24 && rand() < 0.42) {
          col = coreColors[i % coreColors.length];
        } else {
          const cIdx = Math.min(armColors.length - 1, Math.floor(Math.pow(rand(), 1.12) * armColors.length));
          col = armColors[cIdx];
        }
      }

      const r = rNorm * galaxyRadius;
      const spd = (0.052 / (0.24 + rNorm)) * (0.85 + rand() * 0.3);
      const sz = (1.6 + Math.pow(rand(), 2.3) * 4.4) * (isBulge ? 1.15 : 1);
      const alp = (0.25 + rand() * 0.7) * (1 - rNorm * 0.36);
      pushVertex(r, ang, yOff * galaxyRadius, spd, sz, alp, rand() * Math.PI * 2, col, 0.0);
    }

    // 4. Galactic core starburst flare sprites
    pushVertex(0, 0, 0, 0, galaxyRadius * 0.42, 0.92, 0, [0.91, 0.953, 0.996], 3.0);
    pushVertex(0, 0, 0, 0, galaxyRadius * 0.22, 0.95, 1.5, [1.0, 1.0, 1.0], 3.0);

    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    buildBuffer(width, height);
    draw(0);
  }

  function draw(dt) {
    if (!width || !height) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    if (!prefersReducedMotion && dt > 0) {
      simTime += dt;
      const damp = 1 - Math.exp(-6.5 * dt);
      pitch += (targetPitch - pitch) * damp;
      yaw += (targetYaw - yaw) * damp;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += dt * Math.max(280, width * 0.42);
        rp.alpha = Math.max(0, 1 - rp.radius / rp.maxRadius);
        if (rp.alpha <= 0.01) ripples.splice(i, 1);
      }
    }

    gl.enable(gl.BLEND);
    if (isLight) {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    } else {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.uniform1f(uTime, prefersReducedMotion ? 0 : simTime);
    gl.uniform2f(uResolution, width, height);
    gl.uniform1f(uDpr, dpr);
    gl.uniform1f(uPitch, pitch);
    gl.uniform1f(uYaw, yaw);
    gl.uniform1f(uFov, Math.max(width, height) * 0.96);
    gl.uniform2f(uPointer, pointerX, pointerY);
    gl.uniform1f(uPointerActive, pointerActive);
    gl.uniform1f(uIsLight, isLight ? 1.0 : 0.0);
    gl.uniform1f(uMaxPt, maxPointSize);

    for (let i = 0; i < 4; i++) {
      const rp = ripples[i];
      if (rp) {
        gl.uniform4f(uRipples[i], rp.x, rp.y, rp.radius, rp.alpha);
      } else {
        gl.uniform4f(uRipples[i], 0, 0, 0, 0);
      }
    }

    gl.drawArrays(gl.POINTS, 0, vertexCount);
  }

  function loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
    lastNow = now;

    if (isVisible && !document.hidden && !prefersReducedMotion) {
      draw(dt);
    }
    if (isVisible && !prefersReducedMotion) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (prefersReducedMotion || rafId !== null || !isVisible) return;
    lastNow = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
    pointerActive = 1;
    const xRel = pointerX / rect.width - 0.5;
    const yRel = pointerY / rect.height - 0.5;
    targetYaw = baseYaw + xRel * 0.48;
    targetPitch = basePitch - yRel * 0.34;
  }, { passive: true });

  stage.addEventListener("pointerleave", () => {
    pointerActive = 0;
    targetPitch = basePitch;
    targetYaw = baseYaw;
  });

  stage.addEventListener("click", (e) => {
    if (prefersReducedMotion) return;
    const rect = stage.getBoundingClientRect();
    if (ripples.length >= 4) ripples.shift();
    ripples.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 4,
      maxRadius: Math.max(width, height) * 0.58,
      alpha: 1
    });
  });

  if (typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      });
    }, { threshold: 0.01 }).observe(stage);
  }

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(stage);
  }
  window.addEventListener("resize", resize, { passive: true });
  window.redrawGalaxyCanvas = () => draw(0);

  resize();
  startLoop();
}

function init2dGalaxyFallback(stage, canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0;
  let height = 0;
  let dpr = 1;
  const drawStatic = () => {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const cx = width * 0.5;
    const cy = height * 0.48;
    const r = Math.min(width, height) * 0.42;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, isLight ? "rgba(23, 62, 118, 0.35)" : "rgba(232, 243, 254, 0.85)");
    g.addColorStop(0.45, isLight ? "rgba(44, 103, 197, 0.12)" : "rgba(83, 154, 248, 0.22)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  };
  window.addEventListener("resize", drawStatic, { passive: true });
  window.redrawGalaxyCanvas = drawStatic;
  drawStatic();
}

// ==========================================================================
// MOBILE NAVIGATION DRAWER
// ==========================================================================
function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileNavDrawer");
  if (!btn || !drawer) return;

  function setOpen(open) {
    btn.classList.toggle("is-open", open);
    drawer.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
  }

  btn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setOpen(false);
    }
  });
}

// ==========================================================================
// HERO INTERACTIVE 3D PCB SHOWCASE & PERSPECTIVE TILT
// ==========================================================================
function initHeroPcbShowcase() {
  const stage = document.getElementById("heroPcbStage");
  const pcbImg = document.getElementById("heroPcbImg");
  const specsOverlay = document.getElementById("heroPcbSpecsOverlay");
  const pcbTitle = document.getElementById("heroPcbTitle");
  const inspectBtn = document.getElementById("heroPcbInspectBtn");
  const sat1 = document.getElementById("heroSat1");
  const sat2 = document.getElementById("heroSat2");
  const sat3 = document.getElementById("heroSat3");
  const tabs = document.querySelectorAll(".pcb-showcase-tabs .pcb-tab");

  if (!stage || !pcbImg || tabs.length === 0) return;

  const BOARD_PRESETS = {
    "bldc-top": {
      src: "Project/BLDC_MC_V1.0/bldc_top.png",
      title: "60V / 30A BLDC & PMSM FOC Controller",
      specs: "100 kHz SVPWM • 2.7 mΩ OptiMOS 5 • 4-Wire Kelvin",
      sats: ["8-Layer High-TG180", "60V / 30A FOC", "STM32G431 • DRV8353H"],
      projectId: "bldc-motor-driver"
    },
    "mixed-top": {
      src: "Project/Mixed_Signal_Board_FEDEVEL_Course/Mixed_Signal_Board_FEDEVEL_Course_Front.png",
      title: "4-Layer Mixed-Signal Acquisition & DAC Board",
      specs: "14-Bit 250kSPS ADC • 16-Bit Dual DAC • 25 kHz LPF",
      sats: ["4-Layer Ctrl Z₀", "AGND / DGND Star", "STM32F103 • USB-C"],
      projectId: "mixed-signal-board"
    }
  };

  let activeProjectId = "bldc-motor-driver";

  function selectBoard(boardKey) {
    const cfg = BOARD_PRESETS[boardKey];
    if (!cfg) return;
    activeProjectId = cfg.projectId;

    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-board") === boardKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    pcbImg.classList.add("is-swapping");
    setTimeout(() => {
      pcbImg.src = cfg.src;
      pcbImg.alt = `${cfg.title} 3D PCB Render`;
      if (pcbTitle) pcbTitle.textContent = cfg.title;
      if (specsOverlay) specsOverlay.textContent = cfg.specs;
      if (sat1 && cfg.sats[0]) sat1.textContent = cfg.sats[0];
      if (sat2 && cfg.sats[1]) sat2.textContent = cfg.sats[1];
      if (sat3 && cfg.sats[2]) sat3.textContent = cfg.sats[2];
      pcbImg.classList.remove("is-swapping");
    }, 150);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectBoard(tab.getAttribute("data-board"));
    });
  });

  if (inspectBtn) {
    inspectBtn.addEventListener("click", () => {
      openProjectModal(activeProjectId);
    });
  }

  stage.addEventListener("click", () => {
    openProjectModal(activeProjectId);
  });

  if (!prefersReducedMotion) {
    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const xRel = (e.clientX - rect.left) / rect.width - 0.5;
      const yRel = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = (xRel * 5).toFixed(2);
      const rotX = (-yRel * 4).toFixed(2);
      pcbImg.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.015)`;
    });

    stage.addEventListener("mouseleave", () => {
      pcbImg.style.transform = "";
    });
  }
}

// Initialize on load
function bootPortfolio() {
  initInteractiveGalaxy();
  initPortfolioData();
  initAdminTriggers();
  initScrollProgress();
  initMobileMenu();
  initHeroPcbShowcase();
  initModalZoom();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootPortfolio);
} else {
  bootPortfolio();
}
