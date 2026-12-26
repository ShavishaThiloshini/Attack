const { Notification } = require('electron');
const reminderService = require('./reminderService');

const CHECK_INTERVAL_MS = 10 * 1000; // check every 10 seconds

function computeNextRunAt(intervalMinutes, fromDate = new Date()) {
  const safeMinutes = Math.max(1, Number(intervalMinutes) || 60);
  return new Date(fromDate.getTime() + safeMinutes * 60 * 1000).toISOString();
}

function computeNextCustomRunAt(reminder, fromDate = new Date()) {
  const baseMs = Date.parse(reminder.next_run_at || reminder.scheduled_at);
  const nowMs = fromDate.getTime();
  const type = reminder.recurrence_type || 'once';

  if (type === 'once') {
    return null;
  }

  if (type === 'interval') {
    const mins = Math.max(1, Number(reminder.recurrence_interval) || 60);
    return new Date(nowMs + mins * 60 * 1000).toISOString();
  }

  if (type === 'daily') {
    let nextMs = Number.isNaN(baseMs) ? nowMs : baseMs;
    while (nextMs <= nowMs) {
      nextMs += 24 * 60 * 60 * 1000;
    }
    return new Date(nextMs).toISOString();
  }

  if (type === 'weekly') {
    let nextMs = Number.isNaN(baseMs) ? nowMs : baseMs;
    while (nextMs <= nowMs) {
      nextMs += 7 * 24 * 60 * 60 * 1000;
    }
    return new Date(nextMs).toISOString();
  }

  return null;
}

function sendDesktopNotification(title, body) {
  try {
    if (Notification && typeof Notification.isSupported === 'function' && !Notification.isSupported()) {
      return { delivered: false, reason: 'notifications-unsupported' };
    }
    const notification = new Notification({
      title,
      body,
      silent: false,
    });
    notification.show();
    return { delivered: true };
  } catch (err) {
    return { delivered: false, reason: err?.message || 'notification-error' };
  }
}

function formatPresetTitle(reminderType) {
  if (reminderType === 'drink_water') return 'Attack — Drink Water';
  if (reminderType === 'stretch') return 'Attack — Stretch';
  return 'Attack Reminder';
}

function claimAndDeliver({ source, id, scheduledFor, title, body, isStale, now }) {
  const existing = reminderService.getExecution(source, id, scheduledFor);
  if (existing) {
    return existing.status;
  }

  const record = reminderService.recordExecution({
    reminder_source: source,
    reminder_id: id,
    scheduled_for: scheduledFor,
    status: 'pending',
    executed_at: null,
  });

  if (isStale) {
    reminderService.updateExecutionStatus(record.id, 'skipped', now.toISOString());
    return 'skipped';
  }

  const result = sendDesktopNotification(title, body);
  const finalStatus = result.delivered ? 'delivered' : 'failed';
  reminderService.updateExecutionStatus(record.id, finalStatus, now.toISOString());
  return finalStatus;
}

function createReminderManager() {
  let intervalId = null;

  function processPresetReminders(now = new Date()) {
    const presets = reminderService.getPresetReminders();
    const nowMs = now.getTime();

    for (const preset of presets) {
      if (!preset.enabled) continue;

      if (!preset.next_run_at) {
        const nextRunAt = computeNextRunAt(preset.interval_minutes, now);
        reminderService.updatePresetReminder(preset.reminder_type, {
          next_run_at: nextRunAt,
        });
        continue;
      }

      const scheduledMs = Date.parse(preset.next_run_at);
      if (Number.isNaN(scheduledMs)) {
        reminderService.updatePresetReminder(preset.reminder_type, {
          next_run_at: computeNextRunAt(preset.interval_minutes, now),
        });
        continue;
      }

      if (scheduledMs > nowMs) continue;

      // Missed-reminder recovery: skip backlog if more than 2x interval late
      const maxLateMs = Math.max(preset.interval_minutes * 60 * 1000 * 2, 10 * 60 * 1000);
      const isStale = nowMs - scheduledMs > maxLateMs;

      claimAndDeliver({
        source: 'preset',
        id: preset.reminder_type,
        scheduledFor: preset.next_run_at,
        title: formatPresetTitle(preset.reminder_type),
        body: preset.message,
        isStale,
        now,
      });

      reminderService.updatePresetReminder(preset.reminder_type, {
        next_run_at: computeNextRunAt(preset.interval_minutes, now),
      });
    }
  }

  function processCustomReminders(now = new Date()) {
    const customs = reminderService.getCustomReminders();
    const nowMs = now.getTime();

    for (const item of customs) {
      if (!item.enabled || !item.next_run_at) continue;

      const scheduledMs = Date.parse(item.next_run_at);
      if (Number.isNaN(scheduledMs) || scheduledMs > nowMs) continue;

      const isStale = nowMs - scheduledMs > 15 * 60 * 1000;

      claimAndDeliver({
        source: 'custom',
        id: item.id,
        scheduledFor: item.next_run_at,
        title: `Attack — ${item.title}`,
        body: item.message,
        isStale,
        now,
      });

      const nextRunAt = computeNextCustomRunAt(item, now);
      reminderService.updateCustomReminder(item.id, {
        enabled: item.recurrence_type === 'once' ? 0 : item.enabled,
        next_run_at: nextRunAt,
      });
    }
  }

  function tick() {
    const now = new Date();
    try {
      processPresetReminders(now);
    } catch {
      // Keep scheduler alive even if preset check encounters an error
    }
    try {
      processCustomReminders(now);
    } catch {
      // Keep scheduler alive even if custom check encounters an error
    }
  }

  function start() {
    if (intervalId !== null) return;
    tick();
    intervalId = setInterval(tick, CHECK_INTERVAL_MS);
  }

  function refresh() {
    tick();
  }

  function stop() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  return {
    start,
    refresh,
    stop,
    tick,
  };
}

module.exports = {
  createReminderManager,
  computeNextRunAt,
  computeNextCustomRunAt,
};
