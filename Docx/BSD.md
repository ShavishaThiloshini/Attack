# PROJECT ATTACK
## DATABASE SCHEMA DOCUMENT (DSD)

**Document Version:** 1.0  
**Related Documents:** PRD v1.0, TRD v1.0, AFD v1.0, UI/UX Design Brief v1.0  
**Database:** SQLite  
**Platform:** Windows 10/11  
**Application:** Electron + React  
**Storage Type:** Local Database

---

# 1. Database Overview

## 1.1 Purpose

This document defines the database architecture, tables, columns, relationships, constraints, indexes and data management requirements for Project Attack.

SQLite will provide persistent local storage for application settings and reminder information.

## 1.2 Database Objectives

The database must:

- Store application settings.
- Store preset reminder configurations.
- Store custom reminders.
- Store reminder execution records.
- Preserve information after application restarts.
- Prevent duplicate reminder delivery.
- Support reminder editing and deletion.
- Operate without internet connectivity.
- Support future database migrations.

## 1.3 Database Technology

| Specification | Selection |
|---|---|
| Database | SQLite |
| Database file | attack.db |
| Storage | Local application data |
| Access | Electron main process |
| Query method | Parameterized SQL |
| Data format | Relational |
| Foreign keys | Enabled where applicable |
| Cloud synchronization | Not required |

## 1.4 Database Storage Location

The database must be stored inside Electron's user data directory.

Recommended location:

`app.getPath('userData')/database/attack.db`

The database must not be stored inside the application's installation directory.

This ensures that user data can survive application updates and reinstallations where the user data directory is preserved.

---

# 2. Database Tables

The database will contain four primary tables.

| Table | Responsibility |
|---|---|
| app_settings | Application preferences |
| preset_reminders | Drink Water and Stretch configuration |
| custom_reminders | User-created reminders |
| reminder_executions | Reminder delivery history and duplicate prevention |

SQLite's built-in `PRAGMA user_version` will manage schema versions.

---

# 3. Table 01 — app_settings

## 3.1 Purpose

Stores general application preferences and configuration.

## 3.2 Columns

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | Record identifier |
| setting_key | TEXT | NOT NULL, UNIQUE | Setting identifier |
| setting_value | TEXT | NOT NULL | Stored value |
| updated_at | TEXT | NOT NULL | Last update timestamp |

## 3.3 Initial Settings

| Setting Key | Default Value | Description |
|---|---|---|
| app_theme | cozy | Interface theme |
| cat_visible | true | Cat visibility |
| cat_paused | false | Autonomous behaviour status |
| start_with_windows | false | Windows startup preference |
| character_position_x | 100 | Character horizontal position |
| character_position_y | 100 | Character vertical position |

Position values must be validated against current display boundaries before being restored.

## 3.4 SQL Definition

```sql
CREATE TABLE IF NOT EXISTS app_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    setting_key TEXT NOT NULL UNIQUE,
    setting_value TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

# 4. Table 02 — preset_reminders

## 4.1 Purpose

Stores configuration for the two predefined reminder categories.

The application must contain exactly these two preset reminder types:

1. Drink Water
2. Stretch

## 4.2 Columns

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | Record identifier |
| reminder_type | TEXT | UNIQUE, NOT NULL | Reminder category |
| enabled | INTEGER | NOT NULL, DEFAULT 0 | Enabled status |
| interval_minutes | INTEGER | NOT NULL | Reminder interval |
| message | TEXT | NOT NULL | Reminder message |
| next_run_at | TEXT | NULL | Next scheduled execution |
| updated_at | TEXT | NOT NULL | Last update |

## 4.3 Valid Reminder Types

| Type | Display Name |
|---|---|
| drink_water | Drink Water |
| stretch | Stretch |

## 4.4 SQL Definition

```sql
CREATE TABLE IF NOT EXISTS preset_reminders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    reminder_type TEXT NOT NULL UNIQUE
        CHECK (
            reminder_type IN (
                'drink_water',
                'stretch'
            )
        ),

    enabled INTEGER NOT NULL DEFAULT 0
        CHECK (enabled IN (0, 1)),

    interval_minutes INTEGER NOT NULL
        CHECK (interval_minutes > 0),

    message TEXT NOT NULL,

    next_run_at TEXT,

    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## 4.5 Initial Records

```sql
INSERT OR IGNORE INTO preset_reminders
(reminder_type, enabled, interval_minutes, message)
VALUES
(
    'drink_water',
    0,
    60,
    'Take a little break and drink some water!'
),
(
    'stretch',
    0,
    60,
    'Time to stretch those muscles!'
);
```

The initial 60-minute intervals are defaults and must remain configurable by the user.

---

# 5. Table 03 — custom_reminders

## 5.1 Purpose

Stores reminders created by the user.

Users must be able to create, edit, enable, disable and delete their own reminders.

## 5.2 Columns

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | TEXT | PRIMARY KEY | Unique reminder ID |
| title | TEXT | NOT NULL | Reminder title |
| message | TEXT | NOT NULL | Reminder message |
| scheduled_at | TEXT | NOT NULL | Initial scheduled date and time |
| recurrence_type | TEXT | NOT NULL | Recurrence category |
| recurrence_interval | INTEGER | NULL | Recurrence interval |
| recurrence_days_json | TEXT | NULL | Selected weekdays |
| enabled | INTEGER | NOT NULL | Reminder status |
| next_run_at | TEXT | NULL | Next execution time |
| created_at | TEXT | NOT NULL | Creation timestamp |
| updated_at | TEXT | NOT NULL | Last update |

## 5.3 Recurrence Types

| Type | Description |
|---|---|
| once | One-time reminder |
| daily | Repeats every day |
| weekly | Repeats on selected weekdays |
| interval | Repeats after a configured interval |

For weekly reminders, selected weekdays will be stored as a JSON array.

Example:

```json
["MON", "WED", "FRI"]
```

For interval reminders, `recurrence_interval` will contain the number of minutes between executions.

## 5.4 SQL Definition

```sql
CREATE TABLE IF NOT EXISTS custom_reminders (
    id TEXT PRIMARY KEY,

    title TEXT NOT NULL
        CHECK (length(trim(title)) > 0),

    message TEXT NOT NULL
        CHECK (length(trim(message)) > 0),

    scheduled_at TEXT NOT NULL,

    recurrence_type TEXT NOT NULL
        CHECK (
            recurrence_type IN (
                'once',
                'daily',
                'weekly',
                'interval'
            )
        ),

    recurrence_interval INTEGER,

    recurrence_days_json TEXT,

    enabled INTEGER NOT NULL DEFAULT 1
        CHECK (enabled IN (0, 1)),

    next_run_at TEXT,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CHECK (
        recurrence_type != 'interval'
        OR recurrence_interval > 0
    )
);
```

## 5.5 Example Record

| Field | Example |
|---|---|
| id | UUID-generated identifier |
| title | Take a break |
| message | Time to relax for a moment! |
| scheduled_at | 2026-12-20T14:00:00+05:30 |
| recurrence_type | daily |
| recurrence_interval | NULL |
| recurrence_days_json | NULL |
| enabled | 1 |

The example is illustrative; actual dates and times will be supplied by the user.

---

# 6. Table 04 — reminder_executions

## 6.1 Purpose

Records reminder execution attempts.

This table is important for preventing duplicate notifications when the application restarts or a scheduling operation is repeated.

## 6.2 Columns

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | Execution identifier |
| reminder_source | TEXT | NOT NULL | Preset or custom |
| reminder_id | TEXT | NOT NULL | Original reminder identifier |
| scheduled_for | TEXT | NOT NULL | Intended execution time |
| status | TEXT | NOT NULL | Execution status |
| executed_at | TEXT | NULL | Actual execution timestamp |

## 6.3 Valid Values

Reminder sources:

- preset
- custom

Execution statuses:

- pending
- delivered
- failed
- skipped

## 6.4 SQL Definition

```sql
CREATE TABLE IF NOT EXISTS reminder_executions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    reminder_source TEXT NOT NULL
        CHECK (
            reminder_source IN (
                'preset',
                'custom'
            )
        ),

    reminder_id TEXT NOT NULL,

    scheduled_for TEXT NOT NULL,

    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'delivered',
                'failed',
                'skipped'
            )
        ),

    executed_at TEXT,

    UNIQUE (
        reminder_source,
        reminder_id,
        scheduled_for
    )
);
```

The unique constraint ensures that the same reminder occurrence cannot be recorded more than once.

The reminder identifier refers to either the preset reminder's `reminder_type` or the custom reminder's UUID.

---

# 7. Database Indexes

Indexes will improve reminder retrieval and scheduling performance.

## 7.1 Custom Reminder Index

```sql
CREATE INDEX IF NOT EXISTS
idx_custom_reminders_next_run
ON custom_reminders (
    enabled,
    next_run_at
);
```

## 7.2 Preset Reminder Index

```sql
CREATE INDEX IF NOT EXISTS
idx_preset_reminders_enabled
ON preset_reminders (
    enabled,
    next_run_at
);
```

## 7.3 Execution Index

```sql
CREATE INDEX IF NOT EXISTS
idx_reminder_executions_status
ON reminder_executions (
    status,
    scheduled_for
);
```

---

# 8. Database Initialization

## 8.1 Initialization Sequence

When Attack launches:

1. Locate the Electron user data directory.
2. Create the database directory if missing.
3. Open or create attack.db.
4. Enable SQLite foreign-key enforcement.
5. Check the current schema version.
6. Apply required migrations.
7. Create missing tables.
8. Create required indexes.
9. Insert the two preset reminder records if missing.
10. Load saved settings and reminders.
11. Make database services available to the application.

## 8.2 SQLite Configuration

Recommended configuration:

```sql
PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;
```

WAL mode should be used with a single controlled database connection strategy.

The database should be accessed through the Electron main process, not directly from React.

---

# 9. Data Relationships

## 9.1 Application Settings

The app_settings table operates independently.

Each setting is identified by a unique setting_key.

## 9.2 Preset Reminders

The preset_reminders table contains the two predefined reminder configurations.

Each preset can have multiple execution records.

## 9.3 Custom Reminders

Each custom reminder can have multiple execution records.

## 9.4 Reminder Execution Records

The reminder_executions table tracks each scheduled occurrence.

The logical relationship is:

- preset reminder → execution records
- custom reminder → execution records

Because reminder_executions supports two source tables, reminder_id is a polymorphic identifier rather than a conventional foreign key.

Application-level validation must verify the source and identifier.

---

# 10. Reminder Scheduling and Data Flow

## 10.1 Scheduling Workflow

1. Reminder Manager retrieves enabled reminders.
2. Scheduler checks next_run_at.
3. Scheduler identifies due reminders.
4. An execution record is created or checked.
5. Duplicate occurrences are rejected.
6. Reminder information is retrieved.
7. Notification is delivered.
8. Execution status is updated.
9. Next execution time is calculated.
10. Reminder schedule is updated.

## 10.2 Preventing Duplicate Notifications

The application must:

- Use the unique execution constraint.
- Check existing execution records.
- Update execution status after delivery.
- Avoid scheduling the same occurrence twice.
- Reconstruct schedules from persistent data after restarting.

Notification delivery and database updates should be handled carefully. A database record alone cannot guarantee exactly-once delivery if the application crashes between displaying a notification and recording its success.

The implementation must use a documented recovery strategy and avoid blind notification retries.

## 10.3 Missed Reminder Policy

For one-time reminders:

- Do not deliver expired reminders repeatedly after restarting.
- Mark expired occurrences as skipped where appropriate.

For recurring reminders:

- Calculate the next valid occurrence.
- Avoid sending a backlog of outdated notifications.
- Resume normal scheduling.

---

# 11. Date and Time Standards

All scheduled timestamps should use ISO 8601 with timezone information.

Example:

`2026-12-20T14:00:00+05:30`

Requirements:

- Preserve timezone information.
- Use consistent timestamp parsing.
- Handle daylight-saving changes where applicable.
- Recalculate recurring schedules safely.
- Avoid comparing local-time strings without timezone normalization.

The initial schedule should be interpreted in the user's local timezone.

---

# 12. CRUD Operations

## 12.1 Application Settings

Supported operations:

- Create default settings.
- Retrieve settings.
- Update settings.

Settings should use an upsert operation.

## 12.2 Preset Reminders

Supported operations:

- Retrieve both preset reminders.
- Enable or disable a reminder.
- Update interval.
- Update message.
- Update next execution time.

Users must not create additional preset categories.

## 12.3 Custom Reminders

Supported operations:

- Create.
- Read.
- Update.
- Delete.
- Enable.
- Disable.

Deleting a custom reminder must also cancel its pending scheduled tasks.

Execution history should remain available according to the retention policy.

---

# 13. Database Security

The following security measures must be applied:

1. Access SQLite through the Electron main process.
2. Use parameterized SQL queries.
3. Validate all incoming data.
4. Restrict renderer-to-main communication.
5. Avoid unrestricted filesystem access.
6. Enable appropriate SQLite constraints.
7. Prevent invalid reminder values.
8. Handle database errors safely.
9. Avoid exposing database credentials or internal paths unnecessarily.
10. Maintain secure Electron IPC boundaries.

---

# 14. Database Backup and Recovery

The application should:

- Preserve the database during normal application updates.
- Avoid overwriting existing databases during initialization.
- Handle corrupted database errors.
- Provide a recovery strategy.
- Support manual backup of the database file.
- Use SQLite's backup facilities when a consistent backup is required.

The installer must not delete user data during routine updates or uninstallation unless explicitly requested by the user.

---

# 15. Database Testing Requirements

## 15.1 Settings Tests

- Default settings are created.
- Settings can be updated.
- Settings persist after restart.
- Invalid setting values are rejected.

## 15.2 Preset Reminder Tests

- Drink Water is initialized.
- Stretch is initialized.
- Both can be enabled and disabled.
- Intervals can be updated.
- Custom messages persist.

## 15.3 Custom Reminder Tests

- Reminder creation works.
- Required fields are validated.
- Reminder editing works.
- Reminder deletion works.
- Recurrence settings persist.
- Disabled reminders do not execute.

## 15.4 Execution Tests

- Execution records are created.
- Duplicate execution records are rejected.
- Delivery status is updated.
- Missed occurrences are handled.
- Application restart does not duplicate reminder occurrences.

## 15.5 Recovery Tests

- Existing database is reused.
- Missing database is created.
- Database initialization errors are handled.
- Schema migration works.
- Existing records survive application updates.

---

# 16. Database Completion Criteria

The database implementation is accepted when:

1. SQLite initializes successfully.
2. All four tables exist.
3. Default application settings are stored.
4. Both preset reminders are initialized.
5. Custom reminders can be created and managed.
6. Reminder execution records are maintained.
7. Duplicate occurrences are prevented.
8. Indexes are created.
9. Settings and reminders persist across restarts.
10. Data validation works.
11. Database access is restricted to the main process.
12. Backup and recovery considerations are addressed.

---

# 17. Final Database Definition

Project Attack will use a local SQLite database named attack.db.

The database will consist of four primary tables responsible for application settings, preset reminders, custom reminders and reminder execution records.

All database operations will be managed through the Electron main process using validated IPC communication.

The database must provide reliable persistence without requiring a remote server or internet connection.

**Document Status:** Database Schema Document v1.0  
**Related Documents:** PRD v1.0, TRD v1.0, AFD v1.0, UI/UX Design Brief v1.0  
**Next Document:** Implementation Plan