# Stability and Mobile Optimization Plan

The goal is to ensure the MIU website is stable and optimized for mobile devices, addressing issues like layout shifting, registration flow reliability, and general UI performance.

## Proposed Changes

### 1. Layout & Performance (Global)
- **Lazy Loading**: Ensure all images have `loading="lazy"` except for the first hero banner.
- **Aspect Ratios**: Enforce strict aspect ratios on containers to prevent layout shifts during image loading.
- **Scroll Stability**: Add `scroll-behavior: smooth` and `overflow-x: hidden` to the main container.

### 2. Mobile UI Refinement
- **Navigation**: Verify the bottom navigation bar functionality on all mobile devices.
- **Touch Targets**: Increase touch target sizes for buttons and links in the mobile view.
- **Semester Cards**: Optimize the grid layout for smaller screens to prevent overflow.

### 3. Feature-Specific Improvements
- **Registration Flow**: Ensure `board_roll` validation works smoothly and profile detail views are correctly linked.
- **AI Section**: Fix potential height issues and mascot positioning on small screens.
- **Academic Program**: Refine the "behind-the-glass" hover effect to ensure it doesn't cause flickering on touch devices.

## Technical Details
- **CSS**: Use Tailwind's `touch-manipulation` for better mobile interaction.
- **React**: Implement `useMemo` for heavy data sets (like subjects/semesters) to avoid unnecessary re-renders.
- **Supabase**: Optimize fetch queries for teachers and classes to reduce loading time.

## Validation Plan
- Test on different mobile viewports (iOS/Android simulations).
- Verify the registration page detail view.
- Check banner loading stability on slower connections.
