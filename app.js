/* ==========================================================================
   Manveer Kalra Portfolio — Interactive Logic
   Strictly verified GitHub projects & metrics (no excluded projects)
   ========================================================================== */

const PROJECTS = [
  {
    id: "habitgrid",
    name: "HabitGrid",
    kicker: "Android App · Offline-First",
    category: "android",
    badge: "v1.1-alpha",
    artClass: "art-blue",
    metaStat: "2 releases · 8 downloads",
    summary: "GitHub-style contribution heatmap habit tracker with call-style alarms, earnable Revive Coins, HabitGrid Wrapped, and frosted liquid-glass Material 3 themes.",
    tagline: "Free, open-source habit tracker for Android (Android 8.0+)",
    tags: ["Kotlin", "Jetpack Compose", "Room DB", "TileService", "Widgets", "Gemini API"],
    stats: ["v1.1-alpha", "2 Releases", "8 Downloads", "MIT / Apache-2.0"],
    repoUrl: "https://github.com/nobrocoding/HabitGrid",
    releaseUrl: "https://github.com/nobrocoding/HabitGrid/releases/latest",
    highlights: [
      "<strong>Contribution Heatmaps &amp; Views:</strong> 5-level stepped intensity grids, 4 home views (Heatmap, Weekly, Measure, Tick), drag-to-reorder cards, Build &amp; Quit habits, habit stacking chains, and Vacation/Sick streak-freezing exceptions.",
      "<strong>Call-Style Alarm &amp; Revive Coins:</strong> Full-screen lock-screen alarm overlay with a 4-way cross-gesture hub (Complete, Remind Later, Snooze, Skip Day), 24-hour expiry warnings, and a 30-day milestone Revive Coin ledger.",
      "<strong>HabitGrid Wrapped &amp; Analytics:</strong> 9:16 Spotify Wrapped-style Canvas story deck with PNG share-card export, fair Consistency Scores (excluding rest/exception days), 6-month trends, and an optional local Tasks tab.",
      "<strong>Deep Android Integration:</strong> Home-screen widgets, Quick Settings <code>TileService</code>, <code>habitgrid://</code> deep links, App Actions, Biometric/PIN lock, JSON backup merge/replace, and optional BYO Gemini AI with token &amp; RPM guardrails."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="10" y="10" width="200" height="90" rx="14" fill="rgba(255,255,255,0.82)" stroke="rgba(29,78,216,0.2)"/>
        <rect x="22" y="22" width="66" height="8" rx="4" fill="#1e3a8a"/>
        <rect x="150" y="20" width="48" height="12" rx="6" fill="#dbeafe" stroke="#93c5fd"/>
        <circle cx="159" cy="26" r="3" fill="#f59e0b"/>
        <rect x="166" y="24" width="24" height="4" rx="2" fill="#1d4ed8"/>
        <g transform="translate(22,40)">
          <rect x="0" y="0" width="14" height="14" rx="3" fill="#dbeafe"/>
          <rect x="18" y="0" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="36" y="0" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="54" y="0" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="72" y="0" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="90" y="0" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="108" y="0" width="14" height="14" rx="3" fill="#1d4ed8"/>
          <rect x="126" y="0" width="14" height="14" rx="3" fill="#dbeafe"/>
          <rect x="144" y="0" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="162" y="0" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="0" y="18" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="18" y="18" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="36" y="18" width="14" height="14" rx="3" fill="#93c5fd"/>
          <rect x="54" y="18" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="72" y="18" width="14" height="14" rx="3" fill="#dbeafe"/>
          <rect x="90" y="18" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="108" y="18" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="126" y="18" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="144" y="18" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="162" y="18" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="0" y="36" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="18" y="36" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="36" y="36" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="54" y="36" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="72" y="36" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="90" y="36" width="14" height="14" rx="3" fill="#93c5fd"/>
          <rect x="108" y="36" width="14" height="14" rx="3" fill="#1e3a8a"/>
          <rect x="126" y="36" width="14" height="14" rx="3" fill="#60a5fa"/>
          <rect x="144" y="36" width="14" height="14" rx="3" fill="#2563eb"/>
          <rect x="162" y="36" width="14" height="14" rx="3" fill="#60a5fa" stroke="#0f172a" stroke-width="1.5"/>
        </g>
      </svg>`
  },
  {
    id: "cardvault",
    name: "CardVault",
    kicker: "Android App · Security",
    category: "android",
    badge: "v0.4.0-stable",
    artClass: "art-orange",
    metaStat: "19 releases · 71 downloads",
    summary: "Offline-first card wallet in a tactile neo-brutalist stacked deck backed by hardware Android Keystore AES-256 encryption and biometric CVV protection.",
    tagline: "Zero-cloud payment card wallet for Android (Android 7.0+)",
    tags: ["Kotlin 2.2", "Compose", "AES-256", "Biometrics", "Room 2.7", "KSP"],
    stats: ["v0.4.0-stable", "19 Releases", "71 Downloads", "99 Commits"],
    repoUrl: "https://github.com/nobrocoding/Card-Vault",
    releaseUrl: "https://github.com/nobrocoding/Card-Vault/releases/latest",
    highlights: [
      "<strong>Hardware AES-256 Encryption:</strong> Encrypts card numbers, expiry dates, cardholder names, and CVVs locally in Room (<code>2.7.0</code>) + KSP using keys protected inside the Android Keystore — zero cloud sync or accounts.",
      "<strong>Biometric CVV Shield:</strong> Masks CVVs behind fingerprint, face unlock, or device PIN verification (<code>androidx.biometric</code>), paired with an auto-clearing clipboard countdown and configurable auto-lock timers.",
      "<strong>Tactile Neo-Brutalist UI:</strong> Stacked card deck supporting Visa, Mastercard, American Express, and RuPay vector badges, Bank A–Z sorting, live card builder preview, and portable JSON export/import via SAF.",
      "<strong>Consistent Shipping:</strong> 99 commits and 19 signed APK releases with ADB PowerShell installation scripts and upgrade migration guidance."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="42" y="14" width="136" height="68" rx="11" fill="#0f172a" stroke="#0f172a" stroke-width="2" transform="rotate(-5 110 48)"/>
        <rect x="42" y="24" width="136" height="70" rx="11" fill="#ff5a2b" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="56" y="40" width="22" height="16" rx="3.5" fill="#fde68a" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="152" cy="46" r="8" fill="#ffffff" fill-opacity="0.88"/>
        <circle cx="161" cy="46" r="8" fill="#0f172a" fill-opacity="0.82"/>
        <rect x="56" y="68" width="66" height="6" rx="3" fill="#0f172a" fill-opacity="0.8"/>
        <rect x="134" y="66" width="32" height="10" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="142" y="70" width="16" height="2" rx="1" fill="#0f172a"/>
      </svg>`
  },
  {
    id: "compassx",
    name: "CompassX",
    kicker: "Android App · Sensors",
    category: "android",
    badge: "v1.5-stable",
    artClass: "art-red",
    metaStat: "5 releases · 31 downloads",
    summary: "Material 3 Expressive 72-tick compass and dual-mode spirit level with tactile haptic detents, auto-calibration diagnostics, and 18+ themes.",
    tagline: "Precision sensor instrument for Android (Android 7.0+)",
    tags: ["Kotlin", "M3 Expressive", "Sensors", "Haptics", "DataStore"],
    stats: ["v1.5-stable", "5 Releases", "31 Downloads", "18+ Themes"],
    repoUrl: "https://github.com/nobrocoding/CompassX",
    releaseUrl: "https://github.com/nobrocoding/CompassX/releases/latest",
    highlights: [
      "<strong>Precision 72-Tick Dial:</strong> Shortest-path rotating bezel with ±0.7° cardinal magnetic snap, tap-to-lock target bearing offset tracking, True/Magnetic North declination, and live DMS/DEC coordinates &amp; elevation.",
      "<strong>Dual-Mode Spirit Level:</strong> 2D bullseye surface level (Roll/Pitch) + 1D edge inclinometer (±0.8° exact level) with adaptive auto-switching and custom zero/calibration offsets.",
      "<strong>Tactile Haptics &amp; Diagnostics:</strong> Configurable detent intervals (1°, 5°, 15°), 3 haptic strength profiles, live µT magnetic field interference alerts, sensor simulation mode, and 18+ DataStore-persisted theme palettes."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="110" cy="55" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="110" cy="55" r="36" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="2 5.4"/>
        <circle cx="110" cy="55" r="3" fill="#0f172a"/>
        <path d="M110 22L117 55H103L110 22Z" fill="#d9381e"/>
        <path d="M110 88L117 55H103L110 88Z" fill="#334155"/>
        <rect x="98" y="13" width="24" height="11" rx="5.5" fill="#0f172a"/>
        <text x="110" y="21.5" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="7" font-weight="800" fill="#ffffff">N</text>
        <rect x="168" y="43" width="36" height="24" rx="7" fill="#ffffff" stroke="#d9381e" stroke-width="1.5"/>
        <circle cx="186" cy="55" r="7" fill="#fee2e2" stroke="#d9381e" stroke-width="1.2"/>
        <circle cx="186" cy="55" r="2.5" fill="#d9381e"/>
      </svg>`
  },
  {
    id: "retcam",
    name: "RetCam",
    kicker: "Android App · Graphics",
    category: "android",
    badge: "Alpha",
    artClass: "art-slate",
    metaStat: "27 commits · OpenGL ES",
    summary: "Tactile 8-shot instant film camera for Android powered by CameraX, real-time OpenGL ES film shaders, .cube LUTs, and shake-to-develop physics.",
    tagline: "Offline-first instant film camera (active development)",
    tags: ["Kotlin", "CameraX", "Camera2", "OpenGL ES", ".cube LUT", "Room DB"],
    stats: ["Alpha", "27 Commits", "8-Shot Packs", "MIT / Apache-2.0"],
    repoUrl: "https://github.com/nobrocoding/RetCam",
    releaseUrl: null,
    highlights: [
      "<strong>Real-Time Shader Pipeline:</strong> Live CameraX viewfinder and capture engine using custom OpenGL ES film shaders, a <code>.cube</code> LUT parser, and data-driven film profiles (<code>film_packs.json</code>) modeling grain, vignette, and halation.",
      "<strong>Pro Mode &amp; Tactile Ritual:</strong> Camera2 manual controls (ISO, shutter speed, focus, white balance), live spirit level, 8-shot cartridge swaps with a 7-segment LED counter, synthesized audio, and accelerometer shake-to-develop physics.",
      "<strong>Local Polaroid Gallery:</strong> Classic (1:1), Mini (3:4), Wide (4:3), and 4-shot Photo Booth strips stored in Room with 3D flip-to-write back-side notes using handwritten font (<code>caveat.ttf</code>)."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="64" y="14" width="92" height="72" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <rect x="74" y="24" width="22" height="10" rx="3" fill="#475569"/>
        <rect x="128" y="24" width="18" height="10" rx="2.5" fill="#090d16"/>
        <text x="137" y="32" text-anchor="middle" font-family="Consolas, monospace" font-size="8" font-weight="700" fill="#ff5a2b">08</text>
        <circle cx="110" cy="54" r="21" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
        <circle cx="110" cy="54" r="13" fill="#1d4ed8" fill-opacity="0.55" stroke="#93c5fd" stroke-width="1.5"/>
        <circle cx="105" cy="49" r="3.5" fill="#ffffff" fill-opacity="0.75"/>
        <rect x="76" y="82" width="68" height="16" rx="2" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="82" y="86" width="56" height="8" rx="1" fill="#cbd5e1"/>
      </svg>`
  },
  {
    id: "practice-paper",
    name: "Practice Paper Builder",
    kicker: "AI Agent Skill · EdTech",
    category: "skills",
    badge: "SKILL.md",
    artClass: "art-indigo",
    metaStat: "28 commits · DOCX / PDF",
    summary: "Single-file AI skill that turns chapter PDFs or notes into exam-formatted practice papers with cover page, worksheet, diagrams, and combined answer keys.",
    tagline: "Subject-agnostic exam & worksheet generator skill",
    tags: ["SKILL.md", "Node.js (docx)", "Python", "matplotlib", "pdftoppm"],
    stats: ["28 Commits", "Single-File Skill", "DOCX / PDF", "Non-Repeating"],
    repoUrl: "https://github.com/nobrocoding/practice-paper-builder",
    releaseUrl: null,
    highlights: [
      "<strong>Print-Ready Exam Layout:</strong> Produces A4 subjective question papers, illustrated objective worksheets, cover pages, and step-wise marking-scheme answer keys in DOCX/PDF (plus clean Markdown fallback).",
      "<strong>Deterministic Marks Solver:</strong> Uses <code>blueprint.js</code> to compute exact integer question counts summing to any chosen total (10–100 marks) with suggested exam durations.",
      "<strong>Diagrams &amp; Non-Repeating Papers:</strong> Extracts PDF maps/figures via <code>pdftoppm</code> + Pillow, generates white-background diagrams with <code>matplotlib</code>, and supports unique Paper 2/3 follow-up editions."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="72" y="10" width="76" height="90" rx="6" fill="#ffffff" stroke="#4338ca" stroke-width="1.8"/>
        <rect x="80" y="20" width="60" height="9" rx="2" fill="#d9e2f3"/>
        <rect x="84" y="23.5" width="32" height="2.5" rx="1.2" fill="#1e3a8a"/>
        <rect x="80" y="36" width="52" height="3.5" rx="1.7" fill="#64748b"/>
        <rect x="80" y="43" width="44" height="3" rx="1.5" fill="#94a3b8"/>
        <rect x="80" y="53" width="60" height="9" rx="2" fill="#d9e2f3"/>
        <rect x="84" y="56.5" width="26" height="2.5" rx="1.2" fill="#1e3a8a"/>
        <circle cx="84" cy="71" r="3" fill="#2563eb"/>
        <rect x="91" y="69.5" width="34" height="3" rx="1.5" fill="#64748b"/>
        <circle cx="84" cy="81" r="3" fill="#cbd5e1"/>
        <rect x="91" y="79.5" width="40" height="3" rx="1.5" fill="#94a3b8"/>
        <rect x="130" y="88" width="12" height="5" rx="2" fill="#4f46e5"/>
      </svg>`
  },
  {
    id: "chapter-notes",
    name: "Chapter Notes Builder",
    kicker: "AI Agent Skill · EdTech",
    category: "skills",
    badge: "SKILL.md",
    artClass: "art-emerald",
    metaStat: "18 commits · Vector Maps",
    summary: "Turns textbook chapter PDFs into uniform colour-coded study binders (Insights, Solutions, Practice) with vector-preserved maps and diagrams.",
    tagline: "Structured revision notes pipeline as PDF & DOCX",
    tags: ["SKILL.md", "Node.js", "Pillow / NumPy", "Poppler", "LibreOffice"],
    stats: ["18 Commits", "3-Color System", "Vector Maps", "PDF & DOCX"],
    repoUrl: "https://github.com/nobrocoding/Chapter-Notes-Builder",
    releaseUrl: null,
    highlights: [
      "<strong>Uniform 3-Section Design:</strong> Blue <strong>Chapter Insights</strong>, Green <strong>Textbook Solutions</strong>, and Red <strong>Practice Questions</strong> so every chapter looks cohesive in one study binder.",
      "<strong>Vector-Preserving Figures:</strong> Renders pages with <code>pdftoppm</code> and crops maps via Python (<code>crop_figures.py</code>) instead of raster extraction so labels, compass roses, and legends stay sharp.",
      "<strong>Grounded &amp; Configurable:</strong> 5-question intake flow traces definitions and answers strictly back to the textbook and outputs PDF and/or editable DOCX via LibreOffice."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="34" y="18" width="48" height="74" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <rect x="40" y="26" width="36" height="8" rx="2" fill="#dbeafe"/>
        <rect x="40" y="40" width="32" height="3.5" rx="1.5" fill="#93c5fd"/>
        <rect x="40" y="48" width="26" height="3.5" rx="1.5" fill="#bfdbfe"/>
        <rect x="40" y="59" width="36" height="22" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
        <rect x="86" y="18" width="48" height="74" rx="7" fill="#ffffff" stroke="#059669" stroke-width="2"/>
        <rect x="92" y="26" width="36" height="8" rx="2" fill="#d1fae5"/>
        <rect x="92" y="40" width="34" height="3.5" rx="1.5" fill="#34d399"/>
        <rect x="92" y="48" width="28" height="3.5" rx="1.5" fill="#a7f3d0"/>
        <rect x="92" y="60" width="34" height="3.5" rx="1.5" fill="#34d399"/>
        <rect x="92" y="68" width="24" height="3.5" rx="1.5" fill="#a7f3d0"/>
        <rect x="138" y="18" width="48" height="74" rx="7" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
        <rect x="144" y="26" width="36" height="8" rx="2" fill="#fee2e2"/>
        <rect x="144" y="40" width="32" height="3.5" rx="1.5" fill="#f87171"/>
        <rect x="144" y="48" width="28" height="3.5" rx="1.5" fill="#fecaca"/>
        <rect x="144" y="59" width="36" height="22" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      </svg>`
  },
  {
    id: "markdown-logger",
    name: "Markdown Project Logger",
    kicker: "AI Agent Skill · Workflow",
    category: "skills",
    badge: "SKILL.md",
    artClass: "art-amber",
    metaStat: "11 commits · Zero Deps",
    summary: "Single-file AI agent skill for Claude Code, Antigravity, Cursor, and Windsurf that keeps clean, bookmark-ready Markdown logs, specs, and audits.",
    tagline: "Multi-agent documentation & memory protocol",
    tags: ["SKILL.md", "Markdown", "Multi-Agent", "Zero Deps"],
    stats: ["11 Commits", "Zero Dependencies", "4+ AI IDEs", "Conflict-Safe"],
    repoUrl: "https://github.com/nobrocoding/Markdown-project-logger",
    releaseUrl: null,
    highlights: [
      "<strong>4-Phase Session Loop:</strong> Every run follows Detect &amp; Read → One-Time Setup Check → Execute &amp; Reference → Log &amp; Maintain, keeping dedicated subfolders per agent.",
      "<strong>Conflict-Safe Memory:</strong> Treats the IDE's built-in memory as primary while reading user-editable <code>MEMORY.md</code>, pausing to ask before overwriting if they ever disagree.",
      "<strong>Built for Outline Navigation:</strong> Enforces clean H1/H2/H3 structure, auto-indexes large <code>research/</code> folders via <code>00-index.md</code>, and archives logs past ~300 lines."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="16" width="164" height="78" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
        <rect x="28" y="16" width="52" height="78" rx="10" fill="#fffbeb"/>
        <rect x="38" y="28" width="28" height="4" rx="2" fill="#d97706"/>
        <rect x="42" y="38" width="28" height="3.5" rx="1.7" fill="#fbbf24"/>
        <rect x="42" y="47" width="24" height="3.5" rx="1.7" fill="#fcd34d"/>
        <rect x="42" y="56" width="28" height="3.5" rx="1.7" fill="#fbbf24"/>
        <rect x="42" y="65" width="22" height="3.5" rx="1.7" fill="#fcd34d"/>
        <rect x="92" y="28" width="84" height="6" rx="3" fill="#0f172a"/>
        <rect x="92" y="42" width="76" height="3.5" rx="1.7" fill="#94a3b8"/>
        <rect x="92" y="50" width="66" height="3.5" rx="1.7" fill="#cbd5e1"/>
        <rect x="92" y="62" width="84" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
        <rect x="100" y="70" width="52" height="4" rx="2" fill="#b45309"/>
      </svg>`
  },
  {
    id: "fintrack-pro",
    name: "FinTrack Pro",
    kicker: "Private Build · Full-Stack Web",
    category: "private",
    badge: "Private",
    artClass: "art-cyan",
    metaStat: "React 19 · TypeScript",
    summary: "Personal finance, investment tracking, budget controls, and cashflow analytics dashboard with interactive charts and Gemini-powered insights.",
    tagline: "Private full-stack finance analytics prototype",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind v4", "Express", "Recharts"],
    stats: ["Private Repo", "Full-Stack", "Recharts", "Gemini API"],
    repoUrl: null,
    releaseUrl: null,
    highlights: [
      "<strong>Interactive Cashflow Analytics:</strong> Tracks income, expenses, budgets, and investments with responsive Recharts visualizations and motion transitions.",
      "<strong>Modern Web Stack:</strong> Built with React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4, Express backend APIs, and Gemini integration (<code>@google/genai</code>).",
      "<strong>Private Source:</strong> Source code is kept private on GitHub; listed here to reflect full-stack web experience alongside open-source Android work."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="24" y="14" width="172" height="82" rx="11" fill="#ffffff" stroke="#0e7490" stroke-width="1.8"/>
        <rect x="38" y="26" width="44" height="5" rx="2.5" fill="#0f172a"/>
        <rect x="148" y="24" width="34" height="10" rx="5" fill="#cffafe"/>
        <path d="M38 76L68 62L96 68L128 46L156 52L182 36" stroke="#0891b2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="128" cy="46" r="4" fill="#0e7490"/>
        <circle cx="182" cy="36" r="4" fill="#0e7490"/>
        <rect x="38" y="84" width="22" height="4" rx="2" fill="#cbd5e1"/>
        <rect x="70" y="84" width="22" height="4" rx="2" fill="#cbd5e1"/>
        <rect x="102" y="84" width="22" height="4" rx="2" fill="#cbd5e1"/>
        <rect x="134" y="84" width="22" height="4" rx="2" fill="#cbd5e1"/>
      </svg>`
  },
  {
    id: "ai-chat",
    name: "AI Chat",
    kicker: "Private Build · Android AI",
    category: "private",
    badge: "Private",
    artClass: "art-violet",
    metaStat: "Kotlin · Multi-Provider",
    summary: "Multi-provider Android AI assistant featuring scheduled daily AI tasks, automated job notifications, dynamic skills, slash commands, and speech interaction.",
    tagline: "Private Android AI assistant prototype",
    tags: ["Kotlin", "Compose", "Room DB", "Retrofit", "OkHttp", "Firebase AI"],
    stats: ["Private Repo", "Multi-Provider", "Voice & Skills", "Scheduled Tasks"],
    repoUrl: null,
    releaseUrl: null,
    highlights: [
      "<strong>Multi-Provider Architecture:</strong> Connects to multiple AI providers via Retrofit/OkHttp and Firebase AI inside a clean Kotlin &amp; Jetpack Compose interface.",
      "<strong>Scheduled Tasks &amp; Commands:</strong> Supports daily scheduled AI jobs with automated notifications, dynamic reusable skills, slash commands, and speech interaction.",
      "<strong>Private Source:</strong> Source code is kept private on GitHub; highlighted for architecture and AI workflow exploration."
    ],
    svg: `
      <svg viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="18" width="112" height="28" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
        <rect x="42" y="29" width="68" height="6" rx="3" fill="#c4b5fd"/>
        <rect x="78" y="54" width="114" height="36" rx="12" fill="#5b21b6"/>
        <rect x="92" y="66" width="80" height="5" rx="2.5" fill="#ddd6fe"/>
        <rect x="92" y="76" width="54" height="5" rx="2.5" fill="#a78bfa"/>
        <circle cx="172" cy="30" r="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
        <path d="M172 24v12M166 30h12" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/>
      </svg>`
  }
];

const HEATMAP_FOCUS = [
  { label: "HabitGrid · Liquid Glass UI & Heatmaps", lvl: 4 },
  { label: "CardVault · AES-256 Keystore & Biometrics", lvl: 4 },
  { label: "CompassX · 72-Tick Dial & Haptic Detents", lvl: 3 },
  { label: "RetCam · OpenGL ES Film Shaders & LUTs", lvl: 3 },
  { label: "Practice Paper Builder · Marks Blueprint Solver", lvl: 4 },
  { label: "Chapter Notes Builder · Vector Map Cropping", lvl: 3 },
  { label: "Markdown Project Logger · Multi-Agent Spec", lvl: 2 },
  { label: "FinTrack Pro · React 19 + Recharts Dashboard", lvl: 2 },
  { label: "AI Chat · Multi-Provider Scheduled Tasks", lvl: 2 },
  { label: "Material 3 Expressive · Theme Studio", lvl: 3 },
  { label: "Offline-First Architecture · Room & SAF Backups", lvl: 4 },
  { label: "Signed Releases · 26 APK Builds Shipped", lvl: 4 }
];

// ---- Theme Toggle ----
const root = document.documentElement;
const savedTheme = localStorage.getItem("mk-theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
root.setAttribute("data-theme", savedTheme || (prefersDark ? "dark" : "light"));

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("mk-theme", next);
});

// ---- Mobile Menu ----
const mobileBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

mobileBtn.addEventListener("click", () => {
  const open = mobileDrawer.classList.toggle("open");
  mobileBtn.setAttribute("aria-expanded", String(open));
  mobileDrawer.setAttribute("aria-hidden", String(!open));
});

mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  });
});

// ---- Interactive Hero Heatmap ----
const heatmapGrid = document.getElementById("heatmapGrid");
const heatmapHint = document.getElementById("heatmapHint");
const pattern = [
  0,1,2,3,2,1,0,2,3,4,3,2,
  1,3,4,2,3,2,1,3,4,4,2,3,
  2,2,3,4,4,3,2,4,3,4,4,3,
  1,3,4,3,2,4,3,2,4,3,4,4,
  0,2,3,4,3,2,4,3,2,4,3,4
];

pattern.forEach((lvl, i) => {
  const cell = document.createElement("div");
  const focus = HEATMAP_FOCUS[i % HEATMAP_FOCUS.length];
  cell.className = `hm-cell lvl-${lvl}`;
  cell.setAttribute("role", "button");
  cell.setAttribute("tabindex", "0");
  cell.setAttribute("aria-label", focus.label);
  const showHint = () => { heatmapHint.textContent = focus.label; };
  cell.addEventListener("mouseenter", showHint);
  cell.addEventListener("focus", showHint);
  heatmapGrid.appendChild(cell);
});

heatmapGrid.addEventListener("mouseleave", () => {
  heatmapHint.textContent = "Hover tiles to explore focus areas";
});

// ---- Render Projects ----
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  projectsGrid.innerHTML = list.map((p) => `
    <article class="project-card" data-category="${p.category}">
      <div class="project-art ${p.artClass}">
        <span class="project-badge">${p.badge}</span>
        ${p.svg}
      </div>
      <div class="project-body">
        <span class="project-kicker">${p.kicker}</span>
        <h3>${p.name}</h3>
        <p class="project-summary">${p.summary}</p>
        <div class="tag-cloud">
          ${p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="project-foot">
          <span class="meta-stat">${p.metaStat}</span>
          <div class="card-actions">
            <button type="button" class="btn-link" data-open="${p.id}">Details</button>
            ${p.repoUrl ? `<a class="ext-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" aria-label="View ${p.name} on GitHub" title="Open on GitHub">↗</a>` : ""}
          </div>
        </div>
      </div>
    </article>
  `).join("");

  projectsGrid.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.open));
  });
}

renderProjects("all");

// Filter tabs
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

// ---- Project Modal ----
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  modalBody.innerHTML = `
    <div class="modal-kicker">${p.kicker}</div>
    <h3 class="modal-title" id="modalTitle">${p.name}</h3>
    <p class="modal-sub">${p.tagline}</p>
    <div class="modal-stats">
      ${p.stats.map((s) => `<span>${s}</span>`).join("")}
    </div>
    <ul class="modal-list">
      ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
    </ul>
    <div class="tag-cloud" style="margin-bottom: 0;">
      ${p.tags.map((t) => `<span>${t}</span>`).join("")}
    </div>
    <div class="modal-actions">
      ${p.repoUrl ? `<a class="btn btn-primary" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>` : `<span class="meta-stat">Source repository is private on GitHub.</span>`}
      ${p.releaseUrl ? `<a class="btn btn-secondary" href="${p.releaseUrl}" target="_blank" rel="noopener noreferrer">Latest APK Release</a>` : ""}
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// ---- Copy Email + Toast ----
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyEmailLabel = document.getElementById("copyEmailLabel");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

copyEmailBtn.addEventListener("click", async () => {
  const email = "mkalra761@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
  copyEmailLabel.textContent = "Copied!";
  showToast("Email copied to clipboard");
  setTimeout(() => { copyEmailLabel.textContent = "Copy Email"; }, 1800);
});

// ---- Scroll Progress + Active Nav Link ----
const scrollProgress = document.getElementById("scrollProgress");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  scrollProgress.style.width = max > 0 ? `${(h.scrollTop / max) * 100}%` : "0%";

  const y = window.scrollY + 140;
  let activeId = "";
  sections.forEach((sec) => {
    if (y >= sec.offsetTop) activeId = sec.id;
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
  });
}, { passive: true });

// ---- Scroll Reveal ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
