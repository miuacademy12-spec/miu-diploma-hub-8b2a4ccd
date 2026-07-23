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

---

## 5. Developer & AI System Prompt (MIU Diploma Hub Context File)

Copy and paste this entire document (`AGENTS.md`) into **any AI Editor / Chat interface** (Cursor, Windsurf, ChatGPT, Claude) to instantly teach the AI how the project is structured. This reduces token usage, avoids long explanations, and prevents bugs.

### Tech Stack Quick Reference
- **Frontend Framework**: React 19 + TypeScript + TanStack Start (SSR/Vite-based meta-framework)
- **Routing**: File-system routing inside `src/routes/` managed by TanStack Router (e.g. `admin.suggestions.tsx` -> `/admin/suggestions`).
- **Styling**: Tailwind CSS v4.0.0 (configured with custom OKLCH colors inside `src/styles.css`).
- **Backend/DB**: Supabase (Database + Auth + Storage). 
- **Google Drive Storage**: Connected via server-side helpers in `src/lib/drive.server.ts`. 

### Folder Structure & Intent
```text
├── src/
│   ├── components/      # UI components (Radix primitives, Shadcn styled via Tailwind v4)
│   ├── hooks/           # Custom React hooks (e.g. use-site-settings)
│   ├── integrations/    # Supabase initialization and TypeScript schema types
│   ├── lib/             # Helper libraries (drive.server.ts, suggestions.functions.ts)
│   ├── routes/          # Application pages & TanStack router endpoints
│   ├── styles.css       # Main stylesheet importing Tailwind v4 & setting OKLCH theme variables
```

### Key Architectural Standards
1. **RLS (Row Level Security) and Admin Functions**:
   - Always run admin-level database operations inside **server functions** using `supabaseAdmin` from `@/integrations/supabase/client.server` to bypass client RLS rules.
   - Client-side queries should use the default `supabase` client for user-specific data that adheres to RLS.

2. **File Storage Fallback Mechanism**:
   - Primary storage is **Google Drive** using the `drive.server.ts` library.
   - If Google Drive connection fails or token is expired, uploads automatically fallback to **Supabase Storage** (public buckets like `materials` or `short_suggestions`).
   - Supabase files are prefixed with `sp:bucket_name/filename`. All streaming and download utilities in `download.ts` and `drive.server.ts` automatically parse `sp:` prefixed files.

3. **Database Relationships**:
   - `materials` and `short_suggestions` link to `departments` via `department_id` and to `subjects` via `subject_id`.
   - Always ensure these relational columns are saved correctly.

