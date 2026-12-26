const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');
const {
  SCHEMA_VERSION,
  SCHEMA_SQL,
  DEFAULT_SETTINGS,
  DEFAULT_PRESET_REMINDERS,
} = require('./schema');

let db = null;
let dbFilePath = null;

function resolveDbPath(userDataDir) {
  const dbDir = path.join(userDataDir, 'database');
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  return path.join(dbDir, 'attack.db');
}

function persistDatabase() {
  if (!db || !dbFilePath) return;
  const data = db.export();
  fs.writeFileSync(dbFilePath, Buffer.from(data));
}

function runMigrations() {
  const versionResult = db.exec('PRAGMA user_version;');
  const currentVersion =
    versionResult.length > 0 && versionResult[0].values.length > 0
      ? Number(versionResult[0].values[0][0])
      : 0;

  if (currentVersion < SCHEMA_VERSION) {
    db.run(SCHEMA_SQL);
    db.run(`PRAGMA user_version = ${SCHEMA_VERSION};`);
  } else {
    // Ensure tables/indexes exist even if an external file was partially initialized
    db.run(SCHEMA_SQL);
  }
}

function seedDefaults() {
  const now = new Date().toISOString();

  const insertSetting = db.prepare(
    `INSERT OR IGNORE INTO app_settings (setting_key, setting_value, updated_at)
     VALUES (?, ?, ?);`
  );
  for (const setting of DEFAULT_SETTINGS) {
    insertSetting.run([setting.key, setting.value, now]);
  }
  insertSetting.free();

  const insertPreset = db.prepare(
    `INSERT OR IGNORE INTO preset_reminders
       (reminder_type, enabled, interval_minutes, message, updated_at)
     VALUES (?, ?, ?, ?, ?);`
  );
  for (const preset of DEFAULT_PRESET_REMINDERS) {
    insertPreset.run([
      preset.reminder_type,
      preset.enabled,
      preset.interval_minutes,
      preset.message,
      now,
    ]);
  }
  insertPreset.free();
}

async function initDatabase(userDataDir) {
  if (db) return db;

  dbFilePath = resolveDbPath(userDataDir);
  const SQL = await initSqlJs();

  if (fs.existsSync(dbFilePath)) {
    const fileBuffer = fs.readFileSync(dbFilePath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run('PRAGMA foreign_keys = ON;');
  db.run('PRAGMA busy_timeout = 5000;');

  runMigrations();
  seedDefaults();
  persistDatabase();

  return db;
}

function getDb() {
  if (!db) {
    throw new Error('Database has not been initialized. Call initDatabase() first.');
  }
  return db;
}

function queryAll(sql, params = []) {
  const stmt = getDb().prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

function runStatement(sql, params = [], shouldPersist = true) {
  const stmt = getDb().prepare(sql);
  stmt.run(params);
  stmt.free();
  if (shouldPersist) {
    persistDatabase();
  }
}

function closeDatabase() {
  if (!db) return;
  persistDatabase();
  db.close();
  db = null;
  dbFilePath = null;
}

module.exports = {
  initDatabase,
  getDb,
  queryAll,
  queryOne,
  runStatement,
  persistDatabase,
  closeDatabase,
  getDbFilePath: () => dbFilePath,
};
