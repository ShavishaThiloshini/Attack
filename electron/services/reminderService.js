const crypto = require('crypto');
const { queryAll, queryOne, runStatement } = require('../database/database');

const VALID_PRESET_TYPES = new Set(['drink_water', 'stretch']);
const VALID_RECURRENCE_TYPES = new Set(['once', 'daily', 'weekly', 'interval']);
const VALID_SOURCES = new Set(['preset', 'custom']);
const VALID_STATUSES = new Set(['pending', 'delivered', 'failed', 'skipped']);

function normalizeBooleanInt(val) {
  return val ? 1 : 0;
}

function getPresetReminders() {
  return queryAll(
    `SELECT id, reminder_type, enabled, interval_minutes, message, next_run_at, updated_at
     FROM preset_reminders
     ORDER BY id ASC;`
  );
}

function updatePresetReminder(reminderType, updates = {}) {
  if (!VALID_PRESET_TYPES.has(reminderType)) {
    throw new Error(`Invalid preset reminder type: ${String(reminderType)}`);
  }

  const existing = queryOne(
    'SELECT * FROM preset_reminders WHERE reminder_type = ?;',
    [reminderType]
  );
  if (!existing) {
    throw new Error(`Preset reminder not found: ${reminderType}`);
  }

  const enabled =
    updates.enabled !== undefined ? normalizeBooleanInt(updates.enabled) : existing.enabled;

  const intervalMinutes =
    updates.interval_minutes !== undefined
      ? Number(updates.interval_minutes)
      : existing.interval_minutes;

  if (!Number.isInteger(intervalMinutes) || intervalMinutes <= 0) {
    throw new Error('interval_minutes must be a positive integer.');
  }

  const message =
    updates.message !== undefined ? String(updates.message).trim() : existing.message;
  if (!message) {
    throw new Error('Reminder message cannot be empty.');
  }

  const nextRunAt =
    updates.next_run_at !== undefined ? updates.next_run_at : existing.next_run_at;
  const now = new Date().toISOString();

  runStatement(
    `UPDATE preset_reminders
     SET enabled = ?, interval_minutes = ?, message = ?, next_run_at = ?, updated_at = ?
     WHERE reminder_type = ?;`,
    [enabled, intervalMinutes, message, nextRunAt, now, reminderType]
  );

  return queryOne(
    'SELECT * FROM preset_reminders WHERE reminder_type = ?;',
    [reminderType]
  );
}

function getCustomReminders() {
  return queryAll(
    `SELECT id, title, message, scheduled_at, recurrence_type, recurrence_interval,
            recurrence_days_json, enabled, next_run_at, created_at, updated_at
     FROM custom_reminders
     ORDER BY created_at DESC;`
  );
}

function createCustomReminder(payload = {}) {
  const title = typeof payload.title === 'string' ? payload.title.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const scheduledAt = typeof payload.scheduled_at === 'string' ? payload.scheduled_at.trim() : '';
  const recurrenceType = payload.recurrence_type || 'once';

  if (!title) throw new Error('Reminder title is required.');
  if (!message) throw new Error('Reminder message is required.');
  if (!scheduledAt) throw new Error('scheduled_at is required.');
  if (!VALID_RECURRENCE_TYPES.has(recurrenceType)) {
    throw new Error(`Invalid recurrence_type: ${String(recurrenceType)}`);
  }

  let recurrenceInterval = null;
  if (recurrenceType === 'interval') {
    recurrenceInterval = Number(payload.recurrence_interval);
    if (!Number.isInteger(recurrenceInterval) || recurrenceInterval <= 0) {
      throw new Error('recurrence_interval must be a positive integer for interval reminders.');
    }
  }

  const recurrenceDaysJson = Array.isArray(payload.recurrence_days)
    ? JSON.stringify(payload.recurrence_days)
    : payload.recurrence_days_json || null;

  const enabled = payload.enabled !== undefined ? normalizeBooleanInt(payload.enabled) : 1;
  const nextRunAt = payload.next_run_at !== undefined ? payload.next_run_at : scheduledAt;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  runStatement(
    `INSERT INTO custom_reminders (
       id, title, message, scheduled_at, recurrence_type, recurrence_interval,
       recurrence_days_json, enabled, next_run_at, created_at, updated_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      id,
      title,
      message,
      scheduledAt,
      recurrenceType,
      recurrenceInterval,
      recurrenceDaysJson,
      enabled,
      nextRunAt,
      now,
      now,
    ]
  );

  return queryOne('SELECT * FROM custom_reminders WHERE id = ?;', [id]);
}

function updateCustomReminder(id, updates = {}) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new Error('Valid reminder id is required.');
  }
  const existing = queryOne('SELECT * FROM custom_reminders WHERE id = ?;', [id]);
  if (!existing) {
    throw new Error(`Custom reminder not found: ${id}`);
  }

  const title = updates.title !== undefined ? String(updates.title).trim() : existing.title;
  const message =
    updates.message !== undefined ? String(updates.message).trim() : existing.message;
  const scheduledAt =
    updates.scheduled_at !== undefined
      ? String(updates.scheduled_at).trim()
      : existing.scheduled_at;
  const recurrenceType =
    updates.recurrence_type !== undefined ? updates.recurrence_type : existing.recurrence_type;

  if (!title) throw new Error('Reminder title cannot be empty.');
  if (!message) throw new Error('Reminder message cannot be empty.');
  if (!VALID_RECURRENCE_TYPES.has(recurrenceType)) {
    throw new Error(`Invalid recurrence_type: ${String(recurrenceType)}`);
  }

  let recurrenceInterval =
    updates.recurrence_interval !== undefined
      ? updates.recurrence_interval
      : existing.recurrence_interval;
  if (recurrenceType === 'interval') {
    recurrenceInterval = Number(recurrenceInterval);
    if (!Number.isInteger(recurrenceInterval) || recurrenceInterval <= 0) {
      throw new Error('recurrence_interval must be a positive integer for interval reminders.');
    }
  } else {
    recurrenceInterval = null;
  }

  const recurrenceDaysJson = Array.isArray(updates.recurrence_days)
    ? JSON.stringify(updates.recurrence_days)
    : updates.recurrence_days_json !== undefined
      ? updates.recurrence_days_json
      : existing.recurrence_days_json;

  const enabled =
    updates.enabled !== undefined ? normalizeBooleanInt(updates.enabled) : existing.enabled;
  const nextRunAt =
    updates.next_run_at !== undefined ? updates.next_run_at : existing.next_run_at;
  const now = new Date().toISOString();

  runStatement(
    `UPDATE custom_reminders
     SET title = ?, message = ?, scheduled_at = ?, recurrence_type = ?,
         recurrence_interval = ?, recurrence_days_json = ?, enabled = ?,
         next_run_at = ?, updated_at = ?
     WHERE id = ?;`,
    [
      title,
      message,
      scheduledAt,
      recurrenceType,
      recurrenceInterval,
      recurrenceDaysJson,
      enabled,
      nextRunAt,
      now,
      id,
    ]
  );

  return queryOne('SELECT * FROM custom_reminders WHERE id = ?;', [id]);
}

function deleteCustomReminder(id) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new Error('Valid reminder id is required.');
  }
  runStatement('DELETE FROM custom_reminders WHERE id = ?;', [id]);
  return { deleted: true, id };
}

function getExecution(reminderSource, reminderId, scheduledFor) {
  return queryOne(
    `SELECT * FROM reminder_executions
     WHERE reminder_source = ? AND reminder_id = ? AND scheduled_for = ?;`,
    [reminderSource, String(reminderId), String(scheduledFor)]
  );
}

function updateExecutionStatus(id, status, executedAt = new Date().toISOString()) {
  if (!VALID_STATUSES.has(status)) {
    throw new Error(`Invalid execution status: ${String(status)}`);
  }
  runStatement(
    `UPDATE reminder_executions
     SET status = ?, executed_at = ?
     WHERE id = ?;`,
    [status, executedAt, id]
  );
  return queryOne('SELECT * FROM reminder_executions WHERE id = ?;', [id]);
}

function recordExecution({ reminder_source, reminder_id, scheduled_for, status = 'pending', executed_at = null }) {
  if (!VALID_SOURCES.has(reminder_source)) {
    throw new Error(`Invalid reminder_source: ${String(reminder_source)}`);
  }
  if (!VALID_STATUSES.has(status)) {
    throw new Error(`Invalid execution status: ${String(status)}`);
  }
  if (!reminder_id || !scheduled_for) {
    throw new Error('reminder_id and scheduled_for are required.');
  }

  runStatement(
    `INSERT OR IGNORE INTO reminder_executions
       (reminder_source, reminder_id, scheduled_for, status, executed_at)
     VALUES (?, ?, ?, ?, ?);`,
    [reminder_source, String(reminder_id), String(scheduled_for), status, executed_at]
  );

  return getExecution(reminder_source, reminder_id, scheduled_for);
}

module.exports = {
  getPresetReminders,
  updatePresetReminder,
  getCustomReminders,
  createCustomReminder,
  updateCustomReminder,
  deleteCustomReminder,
  getExecution,
  updateExecutionStatus,
  recordExecution,
};
