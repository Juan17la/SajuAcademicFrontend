# UI Components

## Color System

### Activity Type Colors
- **Exam**: `bg-red-100 text-red-800 border-red-300`
- **Assignment**: `bg-blue-100 text-blue-800 border-blue-300`
- **Project**: `bg-purple-100 text-purple-800 border-purple-300`
- **Quiz**: `bg-amber-100 text-amber-800 border-amber-300`
- **Behavior**: `bg-yellow-100/75 text-yellow-800 border-yellow-300` (75% opacity)

### Score Cell Colors
- **90%+**: `bg-emerald-100/70 text-emerald-800`
- **80-89%**: `bg-emerald-50/70 text-emerald-700`
- **70-79%**: `bg-yellow-100/70 text-yellow-800`
- **60-69%**: `bg-orange-100/70 text-orange-800`
- **<60%**: `bg-red-100/70 text-red-800`

### Group Colors
- **Group header**: `bg-emerald-700/10` (subtle green tint)
- **Group sub-activities**: `bg-stone-50/50` (muted background)
- **Group average column**: `bg-emerald-50/30` (light green tint)

## Component Specs

### ScoresToolbar
**Layout**: Horizontal row of controls, wraps on mobile
**Controls**:
1. Search input (flexible width)
2. Filter toggle button (shows/hides filter panel)
3. Add Activity button

**Filter Panel** (shown when toggle active):
- Column sort: label + direction toggle
- Final grade sort: asc/desc button
- Max grade filter: "≤" + number input
- Activity type: dropdown
- Reset button

### ScoresTable
**Layout**: Horizontal scrollable table
**Fixed Columns**:
- Student name (left, sticky)
- Final grade (right, sticky)

**Header Rows**:
- Row 1: Group headers (merged cells) + standalone columns
- Row 2: Sub-activity headers (only for expanded groups)

**Cell Behavior**:
- Double-click to edit
- Color-coded by score
- Group children have muted background

### ActivityModal
**Layout**: Centered modal, max-width 500px
**Sections**:
1. Group toggle (checkbox)
2. Name input
3. Description textarea
4. Type + Weight (side by side)
5. Group-specific fields (when group enabled):
   - Calculation mode toggle (Average / Accumulative)
   - Sub-activity list (add/remove)
6. Save button

### GroupHeader
**Layout**: Merged cell spanning all sub-activities
**Content**:
- Group name (bold, uppercase)
- Calculation mode label (small)
- Expand/collapse arrow (▶ / ▼)
**Behavior**: Click to toggle expand/collapse

### ScoreCell
**States**:
- Display: shows formatted score, color-coded
- Editing: shows number input
**Transitions**:
- Double-click → Edit
- Enter/Blur → Save
- Escape → Cancel

### FinalGradeCell
**Layout**: Fixed right column, sticky
**Style**: `bg-emerald-700/5` (subtle green background)
**Content**: Bold formatted grade

## Keyboard Navigation
- **Tab**: Next cell (right)
- **Shift+Tab**: Previous cell (left)
- **Arrow Up**: Cell above
- **Arrow Down**: Cell below
- **Arrow Left**: Cell left (when not editing)
- **Arrow Right**: Cell right (when not editing)
- **Enter**: Start editing / confirm edit
- **Escape**: Cancel editing
- **Double-click**: Start editing

## Responsive Behavior
- **Desktop**: Full table, all columns visible
- **Tablet**: Horizontal scroll, sticky columns
- **Mobile**: Horizontal scroll, collapsed toolbar, minimal padding

## Animation & Transitions
- Group expand/collapse: 300ms ease
- Cell hover: 150ms background-color
- Modal open/close: 200ms fade
- Toolbar filter panel: 200ms slide
