<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Strict Project UI & Design System Rules (MIU Diploma Hub)

All future UI development, page upgrades, components, and layout additions MUST strictly adhere to the following design system rules without exception:

### 1. Typography & Language Support
- **Fonts**: Primary fonts are `"Hind Siliguri"`, `"Noto Sans Bengali"`, `system-ui`, `sans-serif` for both body text (`--font-sans`) and headings (`--font-display`).
- **Bengali Native Support**: Maintain native, clear Bengali typography across all academic features, notices, and dashboard components.

### 2. Color Palette & Brand Tokens
- **Brand / Primary**: Deep Indigo / Violet (`oklch(0.28 0.13 265)` / `oklch(0.22 0.11 265)`).
- **Brand Accent**: Vibrant Violet-Blue (`oklch(0.62 0.22 260)` / `var(--brand-accent)`).
- **Brand Soft Tints**: `oklch(0.96 0.03 260)` / `var(--brand-soft)`.
- **Gradients**:
  - `bg-gradient-brand`: `linear-gradient(135deg, oklch(0.22 0.11 265), oklch(0.42 0.2 262))`
  - `bg-gradient-hero`: `linear-gradient(135deg, oklch(0.18 0.09 265) 0%, oklch(0.32 0.18 262) 60%, oklch(0.55 0.22 258) 100%)`
- **Color Consistency**: Do not use ad-hoc uncurated colors. Always strictly consume OKLCH design system tokens (`bg-primary`, `bg-brand`, `bg-accent`, `bg-muted`, `text-muted-foreground`, etc.).

### 3. Cards, Corners & Shadows
- **Corner Radius**: Standard `--radius` is `0.75rem` (`rounded-xl`).
- **Shadows**: Consume `shadow-soft` and `shadow-elegant` for interactive components and hero cards.
- **Glassmorphism & Borders**: Use subtle border highlights (`border-border` / `border-brand/10`) with smooth transitions.

### 4. Component Patterns & Animations
- **UI Components**: Build interactive components using Radix UI primitives styled via Tailwind CSS v4 variables.
- **Micro-Animations**: Preserve signature animations (`animate-pop-in`, `animate-marquee`, `animate-testimonial-marquee`, soft hover states).
- **Responsive Layout**: Mobile-first responsive UI tailored for mobile, tablet, and desktop viewports.
