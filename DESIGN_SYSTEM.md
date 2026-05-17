# DESIGN_SYSTEM.md

## 1. BRAND IDENTITY
- **App name:** SAM
- **Tagline:** Sub-second Orchestration
- **Vibe:** Kinetic, technical, and high-performance
- **Mode:** Dark Mode (Absolute Black / Deep Graphite)
- **Inspiration:** Terminal interfaces, n8n canvas, high-speed data flow.

## 2. COLOR PALETTE
- **Primary:** #00FFB2 (Neon Green / Matrix Teal)
- **Primary Glow:** rgba(0, 255, 178, 0.4)
- **Background:** #0A0A0A (Near Black)
- **Surface:** #141414 (Deep Graphite)
- **Border:** rgba(255, 255, 255, 0.08)
- **Text Primary:** #FFFFFF (Pure White)
- **Text Secondary:** rgba(255, 255, 255, 0.5) (Dimmed)

## 3. TYPOGRAPHY
- **Font family:** Inter / Roboto Mono (for technical data)
- **Headings:** 600-800 weight, tight letter-spacing.
- **Body:** 400 weight, 1.6 line-height for readability.

## 4. COMPONENT STANDARDS
- **Glassmorphism:** Use `backdrop-filter: blur(12px)` for floating panels.
- **Borders:** Thin, subtle borders to define structure without visual noise.
- **Buttons:** Neon outlines or solid neon with black text for high contrast.

## 5. ANIMATION
- **Logic:** Everything should "pulse" or "fade" based on state changes.
- **Timing:** Fast (200ms) for UI feedback, Slow (800ms) for background transitions.
- **Visualizer:** Use neon strokes to indicate active paths in the flow.

## 6. FORBIDDEN PATTERNS
1. Using light mode or white backgrounds.
2. Using Rounded corners > 24px (keep it sleek, not bubbly).
3. Using generic system fonts or "playful" emojis like 🏓.
4. Using slow, bouncy animations that delay the user.