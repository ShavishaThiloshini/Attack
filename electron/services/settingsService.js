const { queryAll, queryOne, runStatement } = require('../database/database');

const ALLOWED_SETTING_KEYS = new Set([
  'app_theme',
  'cat_visible',
  'cat_paused',
  'start_with_windows',
  'character_position_x',
  'character_position_y',
]);

function validateSettingKey(key) {
  if (typeof key !== 'string' || !ALLOWED_SETTING_KEYS.has(key)) {
    throw new Error(`Invalid setting key: ${String(key)}`);
  }
}

function getAllSettings() {
  const rows = queryAll(
    'SELECT setting_key, setting_value, updated_at FROM app_settings ORDER BY setting_key ASC;'
  );
  const settings = {};
  for (const row of rows) {
    settings[row.setting_key] = row.setting_value;
  }
  return settings;
}

function getSetting(key) {
  validateSettingKey(key);
  const row = queryOne(
    'SELECT setting_value FROM app_settings WHERE setting_key = ?;',
    [key]
  );
  return row ? row.setting_value : null;
}

function setSetting(key, value) {
  validateSettingKey(key);
  if (value === undefined || value === null) {
    throw new Error(`Setting value for "${key}" cannot be null or undefined.`);
  }
  const stringValue = String(value);
  const now = new Date().toISOString();

  runStatement(
    `INSERT INTO app_settings (setting_key, setting_value, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(setting_key) DO UPDATE SET
       setting_value = excluded.setting_value,
       updated_at = excluded.updated_at;`,
    [key, stringValue, now]
  );

  return { key, value: stringValue, updated_at: now };
}

module.exports = {
  ALLOWED_SETTING_KEYS,
  getAllSettings,
  getSetting,
  setSetting,
};
