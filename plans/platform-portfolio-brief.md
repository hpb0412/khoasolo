# Platform Portfolio Creative Brief

## Positioning

**Concept:** A senior engineer portfolio presented as a technical platform-world.

**Core metaphor:** Moving through complex systems, respecting legacy, optimizing performance, and unlocking cleaner architecture.

**Primary message:** Khoa Do builds fast, maintainable production systems and modernizes complex platforms without ignoring their history.

**Tone:** Mature, technical, confident, playful, performance-oriented.

**Visual style:** Modern vector platformer with subtle arcade/HUD/pixel accents, blueprint grids, code/system motifs, and layered parallax.

**Interaction model:** Scroll-driven website, not a controllable game.

- Desktop: side-scrolling level feeling.
- Mobile: vertical level-map feeling.
- No forced fullscreen.
- No joystick/WASD requirement.
- Content stays readable and semantic.

## Design Principles

1. **Website first, game metaphor second**
   - Normal scroll, links, headings, sections, and cards.
   - The portfolio should still work if decorative layers are removed.

2. **Performance is part of the brand**
   - Lightweight CSS/SVG/HTML first.
   - Minimal client JS.
   - Avoid heavy canvas/game engines.
   - Respect `prefers-reduced-motion`.

3. **Mobile is a different camera, not a smaller desktop**
   - Desktop can feel wider and cinematic.
   - Mobile should stack stages vertically.
   - Decorative foreground can be reduced or hidden.

4. **Respect the legacy**
   - Use visual motifs like old bridges, patched platforms, checkpoints, and refactor signs.
   - Present modernization as careful engineering, not demolition.

## Site Map / Level Map

### 0. Global HUD / Navigation

**Website role:** Main navigation and identity.

**Game metaphor:** HUD/status bar.

**Content:**

- Khoa Do / KhoaSolo mark
- Nav: About, Skills, Projects, Experience, Writing, Contact
- Theme toggle if retained

**Visual ideas:**

- Thin top HUD line
- Small status chips: `13+ yrs`, `Full-stack`, `Performance`, `AI`
- Active section indicator as checkpoint/progress marker

**Mobile:**

- Compact top bar or bottom-safe nav drawer.
- Keep tap targets at least 44px.

---

### 1. Spawn Point / Hero

**Website role:** Immediate positioning and CTA.

**Game metaphor:** Starting platform.

**Primary copy direction:**

> Senior Full-Stack Engineer building fast, maintainable production systems.

Supporting line:

> I modernize complex web platforms, respect legacy constraints, and ship reliable user experiences across frontend, backend, cloud, and AI-assisted workflows.

**Content:**

- Name
- Role
- Short positioning statement
- CTAs: View Projects, View Resume, Contact
- Stats: 13+ years, React/TypeScript/Node, production scale, AI-assisted development

**Visual ideas:**

- Avatar/marker standing on a platform
- Background blueprint skyline
- Foreground grass/circuit silhouettes
- CTA buttons as game signs

**Mobile:**

- Full-height-ish but not forced fullscreen.
- Use `min-height: calc(100svh - header)` carefully, not hard `100vh`.

---

### 2. About / Dialogue Zone

**Website role:** Personality, working style, values.

**Game metaphor:** NPC dialogue / mission briefing.

**Content themes:**

- Driven by performance and maintainability
- Respect the legacy
- Senior engineer who can work across product/engineering boundaries
- Comfortable in frontend, backend, cloud, and AI tooling

**Visual ideas:**

- Dialogue box with portrait/avatar
- “Mission briefing” cards
- Three value cards:
  - Performance
  - Maintainability
  - Modernization

**Mobile:**

- Dialogue boxes become normal readable cards.

---

### 3. Skills / Inventory Loadout

**Website role:** Technical skill overview.

**Game metaphor:** Inventory, tools, power-ups.

**Content groups from resume:**

- Languages: JavaScript, TypeScript, HTML, CSS, Odin
- Frontend: React, Next.js, Vue, Solid, TanStack, Astro, Tailwind, CSS Modules
- Backend: Node.js, Fastify, Express, Hono, Drizzle, RPCs, REST APIs, Better-Auth
- Database: PostgreSQL, NeonDB
- Cloud & DevOps: Docker, AWS, Linode, GitLab CI, ArgoCD
- AI-assisted development: Codex, Pi, Cursor, Ollama, AI SDK

**Visual ideas:**

- Inventory grid
- Tool cards as cartridges/chips
- Category tabs as equipment slots
- Important: avoid unreadable tiny badges

**Mobile:**

- Accordion or grouped cards.
- No horizontal scrolling badge wall.

---

### 4. Projects / Side Quests

**Website role:** Selected personal projects.

**Game metaphor:** Portals, doors, side quests, labs.

#### EPD Comparison

**Metaphor:** Environmental scanner / AI analysis lab.

**Focus:** AI-powered EPD parsing, provenance-backed structured data, comparison UI.

#### Cost Ctl

**Metaphor:** Finance control room.

**Focus:** Full-stack expense management, schema/auth/API/dashboard/data visualization.

#### Party Scout

**Metaphor:** Experimental local map.

**Focus:** IndexedDB, Nx monorepo, React, TanStack Router, Drizzle.

**Visual ideas:**

- Project cards as doors/portals.
- Each has stack chips, summary, primary link, source link if available.
- Hover animation: door glows / platform rises slightly.

**Mobile:**

- Cards stack vertically.
- Keep visual portal header but prioritize copy and links.

---

### 5. Research & Experiments / Hidden Labs

**Website role:** Show curiosity and lower-level engineering depth.

**Game metaphor:** Secret rooms / experimental labs.

#### Chỉ Thuỷ

**Metaphor:** AI agent workshop.

**Focus:** LLM orchestration, workflow automation, tool execution, performance-oriented architecture.

#### Tiny Neural Network

**Metaphor:** Training chamber.

**Focus:** Neural network from scratch, MNIST.

#### Odin-MPC

**Metaphor:** Parser cave / language forge.

**Focus:** Odin binding to C parser combinator library.

**Visual ideas:**

- Darker lab section
- Terminal panels
- Blueprints and data nodes

**Mobile:**

- Keep as “Experiments” cards after Projects.

---

### 6. Experience / Main Campaign

**Website role:** Professional experience timeline.

**Game metaphor:** Main levels / campaign map.

#### Level 1: LogiGear — Automation Engine

**Themes:** test automation frameworks, platform integrations, runtime matching, browser/mobile automation.

#### Level 2: Zalora — Scale & Performance

**Themes:** high-traffic e-commerce, CI/CD modernization, catalog architecture, React Native 60fps feed, checkout optimization.

**Highlight achievements:**

- Compile time: 15 → 8 minutes
- Deployment time: 62 → 36 minutes
- Bundle size reductions
- DOM/API complexity reductions
- 60fps mobile feed
- Checkout revenue impact

#### Level 3: Tamara Pay — Modern Fintech Platform

**Themes:** customer apps, design systems, rebranding, tech migration, campaign platform, reusable libraries, mentoring.

**Visual ideas:**

- Timeline as platform path with checkpoints.
- Each company as a level gate.
- Achievement numbers as collectible medals/checkpoints.

**Mobile:**

- Vertical timeline is natural.
- Each role becomes a checkpoint card.

---

### 7. Writing / Field Notes

**Website role:** Blog/posts.

**Game metaphor:** Field notes, scrolls, save logs.

**Current posts:**

- Journey to AI Land
- Migrating from Vue CLI to Vite
- Greek Alphabet

**Visual ideas:**

- Notes pinned to signposts
- Terminal/logbook cards

**Mobile:**

- Simple list cards.

---

### 8. Contact / Final Gate

**Website role:** Conversion/contact.

**Game metaphor:** Final portal / start a new quest.

**Primary copy direction:**

> Have a complex platform to modernize? Let’s talk.

**Content:**

- Email
- GitHub
- Resume link
- Optional LinkedIn if available

**Visual ideas:**

- Portal/gate with CTA
- “Start quest” button language, but keep conventional label nearby
  - Good: `Start a conversation`
  - Avoid only: `Press Start`

**Mobile:**

- Large accessible CTA buttons.

## Layer System

### Background Layer

Atmosphere only.

- Blueprint grid
- Clouds/skyline/circuit hills
- Distant architecture diagrams
- Slow/subtle parallax on desktop
- Mostly static on mobile

### Main Level Layer

Content layer.

- Platforms
- Cards
- Signs
- Project portals
- Timeline checkpoints
- All meaningful text and links

### Foreground Layer

Depth only.

- Grass/cable silhouettes
- Decorative chips, rocks, rails
- `pointer-events: none`
- Hidden/reduced on mobile

## Implementation Constraints for Later

- Astro components per section.
- Tailwind 4 CSS tokens in global theme.
- CSS/SVG decorations before image-heavy assets.
- Use Astro image optimization for local art if needed.
- IntersectionObserver for active section/progress only if necessary.
- Avoid Phaser/Three.js/canvas for v1.
- Test at 320, 375, 414, 768, 1024, 1440.
- Respect `prefers-reduced-motion`.
- Preserve semantic HTML and heading hierarchy.
