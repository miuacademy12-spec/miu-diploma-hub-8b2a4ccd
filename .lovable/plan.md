# UI Update Plan - Academic Program Section

Update the Academic Program section to match the provided image references, focusing on button styling, card layout, colors, and typography.

## User Requirements
- Update Academic Program buttons to match image reference.
- Change semester badges: fully round (1st) and rounded corner shapes (2nd-8th) as per image.
- Match text content for "Diploma 1st-8th Semester Full Academic Program".
- Match "Enroll Now" button design, color, and arrow.
- Match specific color palettes for each semester button/card from the image.

## Proposed Changes

### 1. Color Palette Update
Update the `semesters` array in `src/routes/index.tsx` to match colors from the reference image:
- 1st: Magenta/Pink gradient
- 2nd: Orange/Amber gradient
- 3rd: Gold/Yellow gradient
- 4th: Green/Emerald gradient
- 5th: Teal/Cyan gradient
- 6th: Blue/Azure gradient
- 7th: Indigo/Purple gradient
- 8th: Deep Pink/Violet gradient

### 2. Layout & Typography Update (`ProgramSection`)
- Update section heading to match image: "ডিপ্লোমা ১ম-৮ম পর্বের পূর্ণাঙ্গ একাডেমিক প্রোগ্রাম" with specific color highlights.
- Update subtext: "ভর্তি হতে তোমার পরচি সিলেক্ট করো".
- Add the "Academic Program 2026" badge styling.
- Adjust the grid and spacing to align 8 cards in a row (desktop).

### 3. Card & Badge Styling
- **Card**: Update the card shape to a rounded vertical rectangle with soft shadows.
- **Badge**:
    - 1st Semester: Fully circular (1st).
    - 2nd-8th Semester: Update to be "round square" (squircle) with rounded corners as per image description.
- **Text Styling**: Ensure "Semester" and "Xম পর্ব" text inside the card matches the image font weights and sizes.

### 4. Enroll Now Button
- Redesign the button at the bottom:
    - Gradient background (Deep Blue to Purple).
    - White text "এখনই ভর্তি হও".
    - Arrow icon styling matching the reference.

## Technical Details
- Use Tailwind CSS v4 utility classes.
- Update `semesters` constant with accurate OKLCH/Hex colors.
- Use `lucide-react` for the arrow icon.
- Maintain existing TanStack Router navigation logic.

## Verification Plan
- Inspect the `/` route in preview.
- Verify desktop and mobile responsiveness.
- Check color consistency with image reference.
- Validate button hover states and navigation.
