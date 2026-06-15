# Activities Schema

## Database Schema

### Updated Classes Table
```sql
CREATE TABLE classes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name            VARCHAR(200) NOT NULL,
    score_type      score_type NOT NULL,        -- 'percentage' | 'numeric' (removed 'letters')
    calculation_mode calculation_mode NOT NULL DEFAULT 'average',  -- 'average' | 'accumulative'
    is_deleted      BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at      TIMESTAMP,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);
```

### Updated Activities Table
```sql
CREATE TABLE activities (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_id        UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    parent_id       UUID REFERENCES activities(id) ON DELETE CASCADE,  -- null = top-level
    name            VARCHAR(200) NOT NULL,
    description     TEXT,
    weight          DECIMAL(5,4) NOT NULL DEFAULT 1.0,  -- 100% default
    activity_type   activity_type NOT NULL,  -- 'exam' | 'assignment' | 'project' | 'quiz' | 'behavior'
    is_group        BOOLEAN NOT NULL DEFAULT FALSE,
    calculation_mode calculation_mode,  -- 'average' | 'accumulative' (only for groups)
    is_deleted      BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at      TIMESTAMP,
    sort_order      INTEGER NOT NULL DEFAULT 0,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);
```

### Updated Scores Table
```sql
CREATE TABLE scores (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_id     UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    student_id      UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    value_numeric   DECIMAL(8,4) NOT NULL,  -- always numeric
    scored_by       UUID NOT NULL REFERENCES users(id),
    scored_at       TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_scores_activity_student UNIQUE (activity_id, student_id)
);
```

## Enums
```sql
CREATE TYPE score_type AS ENUM ('percentage', 'numeric');
CREATE TYPE calculation_mode AS ENUM ('average', 'accumulative');
CREATE TYPE activity_type AS ENUM ('exam', 'assignment', 'project', 'quiz', 'behavior');
```

## API Endpoints

### Activities
```yaml
GET    /api/classes/:id/activities          → List all activities (with group structure)
POST   /api/classes/:id/activities          → Create standalone activity
POST   /api/classes/:id/activity-groups     → Create activity group
PUT    /api/activities/:id                  → Update activity
DELETE /api/activities/:id                  → Soft delete activity
```

### Scores
```yaml
GET    /api/classes/:id/scores              → Full grade sheet (with group averages)
POST   /api/activities/:id/scores           → Create or update score for a student
PUT    /api/scores/:id                      → Update score
DELETE /api/scores/:id                      → Delete score
POST   /api/activities/:id/scores/batch     → Bulk update scores (for spreadsheet)
```

## Request/Response Contracts

### Create Activity (Standalone)
```json
POST /api/classes/:id/activities
{
  "name": "Parcial 1",
  "description": "Primer examen parcial",
  "activity_type": "exam",
  "weight": 1.0,
  "sort_order": 1
}
```

### Create Activity Group
```json
POST /api/classes/:id/activity-groups
{
  "name": "Laboratorios",
  "description": "Grupo de laboratorios",
  "activity_type": "project",
  "weight": 1.0,
  "calculation_mode": "average",
  "sort_order": 4,
  "sub_activities": [
    {
      "name": "Lab 1",
      "description": "Práctica 1",
      "activity_type": "project",
      "weight": 1.0,
      "sort_order": 1
    }
  ]
}
```

### Update Score
```json
POST /api/activities/:id/scores
{
  "student_id": "uuid",
  "value_numeric": 85.5
}
```

## Frontend Data Model

### Activity Interface
```typescript
interface Activity {
  id: string;
  classId: string;
  parentId: string | null;        // null = top-level
  name: string;
  description: string;
  weight: number;                 // 0-1, default 1.0
  activityType: ActivityType;
  isGroup: boolean;
  calculationMode: CalculationMode | null;
  isCollapsed: boolean;
  sortOrder: number;
}
```

### Score Interface
```typescript
interface Score {
  id: string;
  activityId: string;
  studentId: string;
  valueNumeric: number;
}
```

## Shared State
The `ClassDataContext` holds all activities for a class, making them available to both:
- ScoresPage (grade sheet)
- Future ActivitiesPage (activity list)
- Any component that needs activity data

When an activity is added/updated from any page, all pages reflect the change immediately.
