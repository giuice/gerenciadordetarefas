# Task Manager - Visual Overview

## Task States & Transitions

### Task Item Display

#### Active Task (Default)
```
┌─ ☐ Buy groceries        [⏸️] [✏️] [🗑️]
└─ Normal color, full opacity
```

#### Paused Task
```
┌─ ☐ *Call the dentist*   [▶️] [✏️] [🗑️]
└─ Muted text, italic, reduced opacity
```

#### Completed Task
```
┌─ ☑ ̶S̶t̶u̶d̶y̶ ̶f̶o̶r̶ ̶e̶x̶a̶m̶  [✏️] [🗑️]
└─ Strikethrough, faded, pause button disabled
```

---

## Filter Buttons Layout

```
┌──────────────────────────────────────────────┐
│ [ALL] [ACTIVE] [PAUSED] [COMPLETED]          │
│  ▲                                            │
│  └── Currently selected filter (highlighted) │
└──────────────────────────────────────────────┘
```

### Filter Results Example

**Filter: ALL**
```
✓ Active Task 1      [⏸️] [✏️] [🗑️]
✓ Paused Task 2      [▶️] [✏️] [🗑️]
✓ Completed Task 3   [✏️] [🗑️]
Total: 3 tasks shown
```

**Filter: ACTIVE**
```
✓ Active Task 1      [⏸️] [✏️] [🗑️]
Total: 1 task shown
```

**Filter: PAUSED**
```
✓ *Paused Task 2*    [▶️] [✏️] [🗑️]
Total: 1 task shown
```

**Filter: COMPLETED**
```
✓ ̶C̶o̶m̶p̶l̶e̶t̶e̶d̶ ̶T̶a̶s̶k̶ ̶3̶  [✏️] [🗑️]
Total: 1 task shown
```

---

## Statistics Dashboard

### Before (Old Version)
```
Total: 3  |  Completed: 1  |  Active: 2
```

### After (New Version)
```
Total: 3  |  Active: 1  |  Paused: 1  |  Completed: 1
```

---

## User Interaction Flow

### Scenario 1: Working on a Task
```
Step 1: Add Task
       └─ Input: "Learn React"
          State: active: true, completed: false
          Display: Normal

Step 2: Start Working
       └─ User starts task

Step 3: Pause for Break
       └─ Click: [⏸️] Pause Button
          State: active: false, completed: false
          Display: Muted, italicized

Step 4: Resume Later
       └─ Click: [▶️] Resume Button
          State: active: true, completed: false
          Display: Normal again

Step 5: Task Complete
       └─ Click: ☐ Checkbox
          State: active: true, completed: true
          Display: Strikethrough, fade
```

### Scenario 2: Managing Multiple Tasks
```
Task A: Learning JavaScript
   ├─ Status: Active
   ├─ Buttons: [⏸️] [✏️] [🗑️]
   └─ Filter: Active, All

Task B: Review notes
   ├─ Status: Paused (need more time)
   ├─ Buttons: [▶️] [✏️] [🗑️]
   └─ Filter: Paused, All

Task C: Buy coffee
   ├─ Status: Completed
   ├─ Buttons: [✏️] [🗑️] (pause disabled)
   └─ Filter: Completed, All
```

---

## Color & Visual Coding

| State | Color | Opacity | Font | Icon |
|-------|-------|---------|------|------|
| Active | Primary (white) | 100% | Normal | ⏸️ (pause) |
| Paused | Muted (gray) | 60% | Italic | ▶️ (resume) |
| Completed | Secondary (faded) | 70% | Strikethrough | - (none) |

---

## Button Behavior Matrix

| Task State | Checkbox | Pause | Resume | Edit | Delete |
|-----------|----------|-------|---------|------|--------|
| Active | ✅ | ✅ | - | ✅ | ✅ |
| Paused | ✅ | - | ✅ | ✅ | ✅ |
| Completed | ✅ | ❌ (disabled) | - | ✅ | ✅ |

**Legend**: ✅ = Enabled, ❌ = Disabled, - = Hidden

---

## Task Life Cycle Diagram

```
                        ┌──────────────┐
                        │  NEW TASK    │
                        └────┬─────────┘
                             │
                             ▼
                      ┌─────────────┐
                      │   ACTIVE    │◄──┐
                      └────┬───────┬┘   │
                           │       │    │ (resume)
            (complete)      │       │    │
                           │       └────┴─────────────┐
                    (pause)│                         │
                           ▼                         │
                      ┌─────────────┐                │
                      │   PAUSED    │────────────────┘
                      └───┬─────────┘        (resume)
                          │
                   (complete when paused)
                          │
                          ▼
                   ┌──────────────┐
                   │  COMPLETED   │ (end state)
                   └──────────────┘
                   
Additional: Can edit/delete from any state
```

---

## Search + Filter Combination

```
Input: "Learn"
Filter: "Active"

Results:
✓ Learning JavaScript  [⏸️] [✏️] [🗑️]
✓ Learn Python        [⏸️] [✏️] [🗑️]

(Other active tasks not matching "Learn" are hidden)
(All paused or completed tasks are hidden)
```

---

## Mobile/Responsive View

### Desktop (Full Width)
```
┌─────────────────────────────────────────────────┐
│ [Pause] [Edit] [Delete]                         │
│ Task text here...                               │
└─────────────────────────────────────────────────┘
```

### Mobile (Stack)
```
┌──────────────────────┐
│ Task text here...    │
├──────────────────────┤
│ [⏸️] [✏️] [🗑️]      │
└──────────────────────┘
```

---

## Statistics Update Example

### Initial State
```
Total: 0  |  Active: 0  |  Paused: 0  |  Completed: 0
```

### After Adding 3 Tasks
```
Total: 3  |  Active: 3  |  Paused: 0  |  Completed: 0
```

### After Pausing 1 Task
```
Total: 3  |  Active: 2  |  Paused: 1  |  Completed: 0
```

### After Completing 1 Task
```
Total: 3  |  Active: 2  |  Paused: 1  |  Completed: 1
```

### After Deleting All
```
Total: 0  |  Active: 0  |  Paused: 0  |  Completed: 0
```

---

## Accessibility Features

```
┌─────────────────────────────────────────┐
│ Screen Reader Announcements             │
├─────────────────────────────────────────┤
│                                         │
│ Pause button:                           │
│ "Pause task: Buy groceries"             │
│                                         │
│ Resume button:                          │
│ "Resume task: Buy groceries"            │
│                                         │
│ Checkbox:                               │
│ "Mark task as complete"                 │
│ "Mark task as incomplete"               │
│                                         │
│ Filter buttons (aria-pressed):          │
│ "Active" (pressed)                      │
│ "Paused" (not pressed)                  │
│                                         │
└─────────────────────────────────────────┘
```

---

## Keyboard Navigation

```
Tab ─┬─ Task Checkbox
     ├─ Pause Button [⏸️]
     ├─ Edit Button [✏️]
     ├─ Delete Button [🗑️]
     └─ Next Task...

Keyboard Shortcuts:
Enter  - Submit form, activate button
Space  - Toggle checkbox, activate button
Escape - Cancel inline editing
```

---

## Before & After Comparison

### BEFORE
- Tasks: Only "Active" or "Completed"
- Cannot pause/temporarily stop
- Limited filtering (All, Active, Completed)
- No paused task counter
- Button layout: [Edit] [Delete]

### AFTER
- Tasks: "Active", "Paused", or "Completed"
- Can pause and resume tasks anytime
- Enhanced filtering (All, Active, Paused, Completed)
- Separate paused task counter
- Button layout: [Pause/Resume] [Edit] [Delete]
- Visual distinction for paused tasks
- Backward compatible with old data
