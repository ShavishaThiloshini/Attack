const { Notification } = require('electron');
const reminderService = require('./reminderService');

const CHECK_INTERVAL_MS = 30 * 1000; // check every 30 seconds

function computeNextRunAt(intervalMinutes, fromDate = new Date()) {
  const safeMinutes = Math.max(1, Number(intervalMinutes) || 60);
  return new Date(fromDate.getTime() + safeMinutes * 60 * 1000).toISOString();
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

      if (isStale) {
        reminderService.recordExecution({
          reminder_source: 'preset',
          reminder_id: preset.reminder_type,
          scheduled_for: preset.next_run_at,
          status: 'skipped',
          executed_at: now.toISOString(),
        });
      } else {
        const result = sendDesktopNotification(
          formatPresetTitle(preset.reminder_type),
          preset.message
        );
        reminderService.recordExecution({
          reminder_source: 'preset',
          reminder_id: preset.reminder_type,
          scheduled_for: preset.next_run_at,
          status: result.delivered ? 'delivered' : 'failed',
          executed_at: now.toISOString(),
        });
      }

      reminderService.updatePresetReminder(preset.reminder_type, {
        next_run_at: computeNextRunAt(preset.interval_minutes, now),
      });
    }
  }

  function tick() {
    try {
      processPresetReminders(new Date());
    } catch {
      // Keep scheduler alive even if a single tick encounters an error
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
};
