# Plan for Improving Student Dashboard Mobile UI

The user wants to improve the student dashboard, specifically for mobile devices. Key improvements include:
1. Professionalizing the mobile view.
2. Arranging buttons in double layers for a better mobile experience.
3. Adding a bottom navigation bar for mobile.
4. General UI/UX enhancements.

## Proposed Changes

### 1. Navigation & Layout Updates
- **Bottom Navigation Bar**: Implement a fixed bottom navigation bar for mobile users (visible only on `md:hidden`).
- **Header Optimization**: Refine the sticky header to be more compact on mobile, ensuring proper alignment.

### 2. Tab-Specific Mobile Improvements
- **Home Tab**:
    - **Quick Navigation**: Refactor the grid to be more touch-friendly and visually balanced.
    - **Hero Section**: Adjust padding and font sizes for smaller screens.
    - **Stat Grid**: Ensure the grid layout is optimized for mobile (e.g., 2 columns).
- **Suggestions Tab**:
    - Update the semester grid to use the "double-layer" (2-column) layout for better accessibility.

### 3. General Enhancements
- **Animation**: Keep the smooth transitions but ensure they feel snappier on touch devices.
- **Glassmorphism**: Enhance the use of gradients and glassmorphism in accordance with the project's design language.

## Technical Details

### Files to Modify:
- `src/routes/dashboard.tsx`: This is the main file for the student dashboard. I will:
    - Add a `BottomNav` component.
    - Update `StudentPanel` to render the `BottomNav` on mobile.
    - Refactor `HomeTab` and `SuggestionsTab` components to improve mobile responsiveness.
    - Adjust grid layouts (e.g., using `grid-cols-2` more effectively on small screens).

### Design Tokens:
- Will use existing OKLCH tokens: `oklch(0.6 0.22 258)` for indigo/violet accents.
- Will follow the established "professional/lucrative" UI style for the student panel.
