# Design Brief

## Direction
Aks-e-Bilkees — Premium poetry, dua, and songs app. Blue ocean aesthetic with deep navy foundations and turquoise accents. Professional, serene, and sophisticated.

## Tone
Calm, premium, introspective. Ocean-inspired serenity meets editorial elegance. Deep blues and bright turquoise accents evoke water depth and clarity without ostentation.

## Differentiation
Content cards float on ocean-blue layers with turquoise highlights. Typography drives emotional hierarchy. Smooth transitions between depth tones create a meditative, premium experience.

## Color Palette

| Token           | OKLCH (Light)      | OKLCH (Dark)       | Role                              |
| --------------- | ------------------ | ------------------ | --------------------------------- |
| background      | 0.99 0.004 250     | 0.12 0.028 210     | Off-white / deep navy ocean       |
| foreground      | 0.15 0.008 250     | 0.92 0.008 250     | Deep navy / near-white            |
| card            | 0.98 0.006 250     | 0.16 0.032 210     | Off-white / ocean blue card       |
| primary         | 0.52 0.14 200      | 0.7 0.22 190       | Ocean blue (light/dark)           |
| accent          | 0.68 0.18 195      | 0.75 0.22 180      | Bright turquoise (both modes)     |
| muted           | 0.9 0.008 250      | 0.2 0.035 210      | Neutral light / ocean medium      |
| destructive     | 0.55 0.22 25       | 0.65 0.19 22       | Red (both modes)                  |

## Typography
- Display: Lora — poetic serif for headings, titles, emotional resonance
- Body: DM Sans — modern sans-serif, clean navigation and descriptions
- Mono: General Sans — accents, timestamps, technical details
- Scale: Hero `text-5xl md:text-7xl font-bold tracking-tight`, H2 `text-3xl md:text-4xl font-semibold`, Label `text-sm font-semibold tracking-widest`, Body `text-base md:text-lg`

## Elevation & Depth
Layered ocean blues (background → card → highlights) create depth via OKLCH hue/lightness. Subtle shadows on cards. Turquoise accents pop against navy. No gradient backgrounds — layered surfaces and borders signal hierarchy.

## Structural Zones

| Zone        | Light Background | Dark Background | Border                | Notes                                 |
| ----------- | ---------------- | --------------- | --------------------- | ------------------------------------- |
| Header      | bg-card          | bg-card         | border-b border-border | Clear separation, consistent height   |
| Sidebar     | bg-sidebar       | bg-sidebar      | border-r border-border | Persistent left nav, icon + label    |
| Content     | bg-background    | bg-background   | —                     | Main grid of content cards            |
| Card (item) | bg-card          | bg-card         | border border-border   | Generous padding, shadow-card on hover |
| Footer      | bg-muted/10      | bg-muted/30     | border-t border-border | Optional footer zone                  |

## Spacing & Rhythm
6px base unit. Content cards spaced 1.5rem apart (gap-6). Section headers 2.5rem margin-top. Micro-spacing within cards: 1rem padding, 0.75rem label gaps. Breathing room prioritized.

## Component Patterns
- Buttons: Primary (bg-accent text-accent-foreground rounded-md hover:opacity-90), Secondary (border border-accent rounded-md)
- Cards: Rounded-lg, bg-card, border border-accent/20, shadow-card on hover, 1rem padding
- Badges: Rounded-full, bg-muted, text-muted-foreground, px-2.5 py-0.5, text-xs

## Motion
- Entrance: Fade-in 300ms ease-out on page load, staggered 50ms per card
- Hover: Shadow lift + opacity shift on cards (transition-smooth 0.3s)
- Decorative: None (restraint emphasized)

## Constraints
- No full-page gradients or ambient blur effects
- Typography hierarchy drives visual weight, not shadow stacking
- Gold accent used sparingly: buttons, highlights, active states
- Mobile-first responsive; sidebar collapses to drawer on sm screens

## Signature Detail
Turquoise accent line left of poetry card titles — subtle vertical line echoing editorial elegance. Reinforces premium, meditative experience. Ocean shimmer text gradient on hero titles.
