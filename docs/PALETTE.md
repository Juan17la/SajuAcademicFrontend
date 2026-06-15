# Saju Academic - Design System & Color Palette

## Design Philosophy
**Brutalist + Minimalistic combination.** Brutalism is applied to interactive elements (buttons, navigation, CTAs) that the user should find easily. Minimalism is used for content areas and backgrounds to maintain readability.

---

## Color Palette

### Primary Colors

| Color | Tailwind Class | Hex | Usage |
|-------|---------------|-----|-------|
| **Emerald 700** | `emerald-700` | `#047857` | **Representative color.** Primary CTAs, active navigation indicators, accent borders, header accents, primary buttons |
| **Emerald 800** | `emerald-800` | `#065f46` | Hover state for emerald-700 buttons, darker accent |
| **Stone 900** | `stone-900` | `#1c1917` | Borders, shadows, inverted backgrounds (active nav), text on light backgrounds |

### Neutral Colors

| Color | Tailwind Class | Hex | Usage |
|-------|---------------|-----|-------|
| **White** | `white` | `#ffffff` | Card backgrounds, header background, text on dark backgrounds |
| **Stone 50** | `stone-50` | `#fafaf9` | Input backgrounds, subtle surfaces, page backgrounds |
| **Stone 600** | `stone-600` | `#57534e` | Secondary text, muted content |

---

## Brutalist Design Patterns

### Buttons (ButtonBrutalist)
```
bg-emerald-700 border-2 border-stone-900 text-white
shadow-[4px_4px_0_0_#1c1917]
hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800
active:translate-x-1 active:translate-y-1 active:shadow-none
```

### Navigation Links (NavbarBrutalist)
**Inactive:**
```
bg-emerald-700 text-white border-2 border-stone-900
shadow-[4px_4px_0_0_#1c1917]
hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917]
```

**Active:**
```
bg-stone-900 text-white border-2 border-stone-900
shadow-[4px_4px_0_0_#1c1917]
cursor-default
```

### Header (DashboardHeader)
```
bg-white border-b-4 border-emerald-700
shadow-[0px_4px_0_0_#1c1917]
```

### Cards & Containers
```
bg-white border-2 border-emerald-700
```

---

## Key Principles

1. **Hard shadows only** - No blur, always `shadow-[Xpx_Xpx_0_0_#1c1917]`
2. **Thick borders** - Always `border-2` or `border-4` with `stone-900` or `emerald-700`
3. **No rounded corners** - Always `rounded-none` or omit rounded classes
4. **Interactive feedback** - Translate on hover/active to simulate pressing
5. **High contrast** - White backgrounds with emerald-700 and stone-900
6. **Uppercase for emphasis** - Navigation and headers use `uppercase tracking-wide`

---

## When to Use Brutalism

**Use brutalist styling for:**
- Primary action buttons (Submit, Save, Create)
- Navigation links (active state)
- CTAs that need to stand out
- Header accents and borders

**Use minimalistic styling for:**
- Content areas (text, cards)
- Input fields
- Backgrounds
- Secondary information
