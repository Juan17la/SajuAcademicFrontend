# Scores Architecture

## Overview
The scores page is a native React table (not Handsontable) that displays student grades for all activities in a class. It supports groups, filtering, sorting, and keyboard navigation.

## Table Structure

### Columns
- **Student Name** (fixed left column): Last name, First name + student code
- **Activity Columns**: One per activity (or group)
  - Standalone activities: single column
  - Groups: expandable column with average + sub-activity columns
- **Final Grade** (fixed right column): Auto-calculated based on class calculation mode

### Group Behavior
- Groups have a merged header row
- Click group header to expand/collapse
- When collapsed: only group average visible
- When expanded: group average + sub-activities visible
- Sub-activities have muted background to indicate grouping

### Column Types
- `group`: Group header (expandable)
- `standalone`: Single activity column
- `group-child`: Sub-activity inside a group

## Calculation Logic

### Group Score Calculation
```
average mode: sum(child_score * child_weight) / sum(child_weight)
accumulative mode: sum(child_score * child_weight)
```

### Final Grade Calculation
```
average class mode: sum(top_level_score * top_level_weight) / sum(top_level_weight)
accumulative class mode: sum(top_level_score * top_level_weight)
```

### Default Weights
- If no weight specified: 100% (1.0)
- All standalone activities in average class: equal weight
- Accumulative classes: weights are used as-is

## Filtering & Sorting

### Search Bar
- Filters by: student name, student code, score value, activity name
- Combined single search (no separate fields)

### Toolbar Controls
1. **Search**: text input for all search types
2. **Column Sort**: asc/desc by selected column
3. **Final Grade Sort**: asc/desc by final grade
4. **Max Grade Filter**: only show students with final grade ≤ value
5. **Activity Type Filter**: show only columns of selected type
6. **Reset**: clear all filters

### Filter Behavior
- When filtering by type, groups still show but only the group average
- Search is case-insensitive
- Filters are combined (AND logic)

## Keyboard Navigation
- **Tab/Shift+Tab**: Move between cells
- **Arrow keys**: Navigate up/down/left/right
- **Enter**: Start editing cell
- **Escape**: Cancel editing
- **Double-click**: Start editing cell

## State Management
Uses `ClassDataContext` for shared state:
- `activities`: all activities (with group structure)
- `scores`: all scores
- `students`: all students
- `classData`: current class info

Mutations:
- `addActivity`: add new activity or group
- `updateActivity`: modify activity
- `toggleGroupCollapse`: expand/collapse group
- `updateScore`: update a score value

## Responsive Design
- Table is horizontally scrollable
- Student name and final grade columns are sticky
- Toolbar wraps on mobile
- Filter panel collapses into toggle button

## File Structure
```
ScoresPage/
├── ScoresPage.tsx      # Main orchestration
├── ScoresTable.tsx     # Native table with merged headers
├── ScoresToolbar.tsx   # Filter bar
├── ActivityModal.tsx   # Create activity/group
├── GroupHeader.tsx     # Merged group header
├── ScoreCell.tsx       # Editable cell with color coding
├── FinalGradeCell.tsx  # Final grade column
└── utils.ts            # Calculation helpers
```
