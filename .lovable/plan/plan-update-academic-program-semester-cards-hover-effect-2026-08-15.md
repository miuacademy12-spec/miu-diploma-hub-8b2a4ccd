# Plan - Update Academic Program Semester Cards Hover Effect

The user wants to refine the hover interaction for the semester cards in the "Academic Program" section. Specifically, the top and bottom colored lines should be removed or hidden by default, and a colored glow should appear behind the "glass" card only on hover.

## Technical Details

- **File**: `src/routes/index.tsx`
- **Component**: `ProgramSection`
- **Logic**:
    - Modify the `semesters.map` block.
    - Remove the existing top and bottom absolute positioned `div` elements (lines 512-519).
    - Add a new "background highlight" `div` behind the main glass base.
    - This highlight will have `opacity-0` by default and `group-hover:opacity-100` on hover.
    - The highlight will use the semester's primary color (`s.from`) and a blur effect to create a glow from "behind" the glass.

## Changes

1.  **Remove Top/Bottom Lines**: Delete the two `div` elements at lines 512-519 that represent the static colored lines.
2.  **Add Background Glow**:
    - Insert a `div` at the beginning of the `Link` content (relative z-0).
    - Styling: `absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-10 transition-all duration-700 blur-[20px]`
    - Inline Style: `backgroundColor: s.from`
3.  **Adjust Glass Base**:
    - Ensure the glass base (`bg-white/80 backdrop-blur-xl`) remains clean.
    - On hover, maybe increase the border opacity or shadow slightly to complement the background glow.

## Validation Plan

- Verify that the semester cards no longer have top/bottom lines by default.
- Hover over each card to ensure a smooth, colored glow appears from behind the card.
- Check mobile responsiveness to ensure the glow doesn't cause layout issues.
