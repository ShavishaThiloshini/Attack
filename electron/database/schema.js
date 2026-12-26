const SCHEMA_VERSION = 1;

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS app_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    setting_key TEXT NOT NULL UNIQUE,
    setting_value TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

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

CREATE INDEX IF NOT EXISTS idx_custom_reminders_next_run
    ON custom_reminders (enabled, next_run_at);

CREATE INDEX IF NOT EXISTS idx_preset_reminders_enabled
    ON preset_reminders (enabled, next_run_at);

CREATE INDEX IF NOT EXISTS idx_reminder_executions_status
    ON reminder_executions (status, scheduled_for);
`;

const DEFAULT_SETTINGS = [
  { key: 'app_theme', value: 'cozy' },
  { key: 'cat_visible', value: 'true' },
  { key: 'cat_paused', value: 'false' },
  { key: 'start_with_windows', value: 'false' },
  { key: 'character_position_x', value: '100' },
  { key: 'character_position_y', value: '100' },
];

const DEFAULT_PRESET_REMINDERS = [
  {
    reminder_type: 'drink_water',
    enabled: 0,
    interval_minutes: 60,
    message: 'Take a little break and drink some water!',
  },
  {
    reminder_type: 'stretch',
    enabled: 0,
    interval_minutes: 60,
    message: 'Time to stretch those muscles!',
  },
];

module.exports = {
  SCHEMA_VERSION,
  SCHEMA_SQL,
  DEFAULT_SETTINGS,
  DEFAULT_PRESET_REMINDERS,
};
