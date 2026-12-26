import React, { useEffect, useState } from 'react';
import '../styles/settings.css';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'general', label: 'General Settings' },
  { id: 'behaviour', label: 'Cat Behaviour' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'custom', label: 'Custom Reminders' },
  { id: 'startup', label: 'Startup Settings' },
  { id: 'about', label: 'About Attack' },
];

const EMPTY_CUSTOM_FORM = {
  id: null,
  title: '',
  message: '',
  scheduled_at: '',
  recurrence_type: 'once',
  recurrence_interval: 60,
  enabled: true,
};

export function SettingsWindow({ initialSection = 'overview' }) {
  const [section, setSection] = useState(initialSection);
  const [appState, setAppState] = useState({ catVisible: true, catPaused: false });
  const [settings, setSettings] = useState({});
  const [presets, setPresets] = useState([]);
  const [presetDrafts, setPresetDrafts] = useState({});
  const [customs, setCustoms] = useState([]);
  const [form, setForm] = useState(EMPTY_CUSTOM_FORM);
  const [toast, setToast] = useState(null);
  const [appInfo, setAppInfo] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const loadAll = async () => {
    if (!window.attackAPI) return;
    try {
      const [st, allSettings, pr, cu, info] = await Promise.all([
        window.attackAPI.getState(),
        window.attackAPI.getSettings(),
        window.attackAPI.getPresetReminders(),
        window.attackAPI.getCustomReminders(),
        window.attackAPI.getAppInfo(),
      ]);
      if (st) setAppState(st);
      if (allSettings) setSettings(allSettings);
      if (pr) {
        setPresets(pr);
        const drafts = {};
        for (const p of pr) {
          drafts[p.reminder_type] = {
            interval_minutes: p.interval_minutes,
            message: p.message,
          };
        }
        setPresetDrafts(drafts);
      }
      if (cu) setCustoms(cu);
      if (info) setAppInfo(info);
    } catch {
      // ignore load errors in browser preview
    }
  };

  useEffect(() => {
    loadAll();
    const unsubNav = window.attackAPI?.onSettingsNavigate?.((next) => {
      if (next) setSection(next);
    });
    const unsubState = window.attackAPI?.onStateChange?.((st) => {
      if (st) setAppState(st);
    });
    return () => {
      if (typeof unsubNav === 'function') unsubNav();
      if (typeof unsubState === 'function') unsubState();
    };
  }, []);

  const handleToggleVisible = async () => {
    const next = await window.attackAPI?.setCatVisible(!appState.catVisible);
    if (next) setAppState(next);
  };

  const handleTogglePaused = async () => {
    const next = await window.attackAPI?.setCatPaused(!appState.catPaused);
    if (next) setAppState(next);
  };

  const handlePresetSave = async (preset, updates = {}) => {
    const draft = presetDrafts[preset.reminder_type] || {};
    const intervalMinutes = Math.max(
      1,
      Math.round(Number(updates.interval_minutes ?? draft.interval_minutes ?? preset.interval_minutes) || 60)
    );
    const rawMsg = updates.message ?? draft.message ?? preset.message;
    const message = String(rawMsg || '').trim() || preset.message;

    const payload = {
      ...updates,
      interval_minutes: intervalMinutes,
      message,
    };

    const updated = await window.attackAPI?.updatePresetReminder(
      preset.reminder_type,
      payload
    );
    if (updated) {
      setPresets((prev) =>
        prev.map((p) => (p.reminder_type === updated.reminder_type ? updated : p))
      );
      setPresetDrafts((prev) => ({
        ...prev,
        [updated.reminder_type]: {
          interval_minutes: updated.interval_minutes,
          message: updated.message,
        },
      }));
      showToast('Preset reminder saved.');
    }
  };

  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.message.trim() || !form.scheduled_at) return;

    const payload = {
      title: form.title.trim(),
      message: form.message.trim(),
      scheduled_at: new Date(form.scheduled_at).toISOString(),
      recurrence_type: form.recurrence_type,
      recurrence_interval:
        form.recurrence_type === 'interval' ? Number(form.recurrence_interval) : null,
      enabled: form.enabled,
    };

    if (form.id) {
      await window.attackAPI?.updateCustomReminder(form.id, payload);
      showToast('Custom reminder updated.');
    } else {
      await window.attackAPI?.createCustomReminder(payload);
      showToast('Custom reminder created.');
    }
    setForm(EMPTY_CUSTOM_FORM);
    loadAll();
  };

  const handleCustomEdit = (item) => {
    setForm({
      id: item.id,
      title: item.title,
      message: item.message,
      scheduled_at: item.scheduled_at ? item.scheduled_at.slice(0, 16) : '',
      recurrence_type: item.recurrence_type || 'once',
      recurrence_interval: item.recurrence_interval || 60,
      enabled: Boolean(item.enabled),
    });
  };

  const handleCustomDelete = async (id) => {
    await window.attackAPI?.deleteCustomReminder(id);
    setCustoms((prev) => prev.filter((c) => c.id !== id));
    showToast('Custom reminder deleted.');
  };

  const handleStartupToggle = async () => {
    const current = settings.start_with_windows === 'true';
    const nextVal = String(!current);
    await window.attackAPI?.setSetting('start_with_windows', nextVal);
    setSettings((prev) => ({ ...prev, start_with_windows: nextVal }));
    showToast('Startup preference saved.');
  };

  return (
    <div className="settings-layout">
      <aside className="settings-sidebar">
        <div className="settings-brand">Attack Settings</div>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`nav-btn ${section === s.id ? 'active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            {s.label}
          </button>
        ))}
      </aside>

      <main className="settings-content">
        {toast && <div className="toast">{toast}</div>}

        {section === 'overview' && (
          <>
            <h1 className="section-title">Overview</h1>
            <p className="section-subtitle">Quick status for your desktop companion Attack.</p>
            <div className="card">
              <div className="toggle-row">
                <span>Cat Visibility</span>
                <span className={`status-pill ${appState.catVisible ? 'on' : ''}`}>
                  {appState.catVisible ? 'Visible' : 'Hidden'}
                </span>
              </div>
              <div className="toggle-row">
                <span>Autonomous Behaviour</span>
                <span className={`status-pill ${!appState.catPaused ? 'on' : ''}`}>
                  {appState.catPaused ? 'Paused' : 'Active'}
                </span>
              </div>
              <div className="toggle-row">
                <span>Custom Reminders</span>
                <span className="status-pill">{customs.length} saved</span>
              </div>
            </div>
          </>
        )}

        {section === 'general' && (
          <>
            <h1 className="section-title">General Settings</h1>
            <p className="section-subtitle">Control Attack&apos;s visibility and desktop presence.</p>
            <div className="card">
              <div className="toggle-row">
                <div>
                  <div className="card-title">Show Attack on Desktop</div>
                  <div className="section-subtitle" style={{ marginBottom: 0 }}>
                    Hide or show the transparent companion window.
                  </div>
                </div>
                <button className="btn btn-primary" onClick={handleToggleVisible}>
                  {appState.catVisible ? 'Hide Cat' : 'Show Cat'}
                </button>
              </div>
            </div>
          </>
        )}

        {section === 'behaviour' && (
          <>
            <h1 className="section-title">Cat Behaviour</h1>
            <p className="section-subtitle">Pause or resume Attack&apos;s autonomous roaming and states.</p>
            <div className="card">
              <div className="toggle-row">
                <div>
                  <div className="card-title">Autonomous Behaviour Engine</div>
                  <div className="section-subtitle" style={{ marginBottom: 0 }}>
                    Reminders continue running even while paused.
                  </div>
                </div>
                <button className="btn btn-primary" onClick={handleTogglePaused}>
                  {appState.catPaused ? 'Resume Cat' : 'Pause Cat'}
                </button>
              </div>
            </div>
          </>
        )}

        {section === 'reminders' && (
          <>
            <h1 className="section-title">Preset Reminders</h1>
            <p className="section-subtitle">Configure Drink Water and Stretch notifications.</p>
            {presets.map((preset) => {
              const draft = presetDrafts[preset.reminder_type] || {
                interval_minutes: preset.interval_minutes,
                message: preset.message,
              };
              return (
                <div className="card" key={preset.reminder_type}>
                  <div className="card-header">
                    <span className="card-title">
                      {preset.reminder_type === 'drink_water' ? 'Drink Water' : 'Stretch'}
                    </span>
                    <span className={`status-pill ${preset.enabled ? 'on' : ''}`}>
                      {preset.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <div className="form-row">
                    <label>Interval (minutes)</label>
                    <input
                      type="number"
                      min="1"
                      value={draft.interval_minutes}
                      onChange={(e) =>
                        setPresetDrafts((prev) => ({
                          ...prev,
                          [preset.reminder_type]: {
                            ...draft,
                            interval_minutes: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="form-row">
                    <label>Message</label>
                    <input
                      type="text"
                      value={draft.message}
                      onChange={(e) =>
                        setPresetDrafts((prev) => ({
                          ...prev,
                          [preset.reminder_type]: {
                            ...draft,
                            message: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  {preset.enabled && preset.next_run_at && (
                    <p style={{ fontSize: 12, color: '#7a5840', marginBottom: 10 }}>
                      Next reminder: {new Date(preset.next_run_at).toLocaleTimeString()}
                    </p>
                  )}
                  <div className="actions-row">
                    <button
                      className="btn btn-primary"
                      onClick={() =>
                        handlePresetSave(preset, { enabled: !preset.enabled })
                      }
                    >
                      {preset.enabled ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handlePresetSave(preset, {})}
                    >
                      Save
                    </button>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {section === 'custom' && (
          <>
            <h1 className="section-title">Custom Reminders</h1>
            <p className="section-subtitle">Create, edit, or delete your own scheduled reminders.</p>
            <form className="card" onSubmit={handleCustomSubmit}>
              <div className="card-title" style={{ marginBottom: 10 }}>
                {form.id ? 'Edit Reminder' : 'New Reminder'}
              </div>
              <div className="form-row">
                <label>Title</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label>Message</label>
                <input
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label>Date &amp; Time</label>
                <input
                  required
                  type="datetime-local"
                  value={form.scheduled_at}
                  onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label>Recurrence</label>
                <select
                  value={form.recurrence_type}
                  onChange={(e) => setForm({ ...form, recurrence_type: e.target.value })}
                >
                  <option value="once">One-time</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="interval">Interval (minutes)</option>
                </select>
              </div>
              {form.recurrence_type === 'interval' && (
                <div className="form-row">
                  <label>Interval (minutes)</label>
                  <input
                    type="number"
                    min="1"
                    value={form.recurrence_interval}
                    onChange={(e) =>
                      setForm({ ...form, recurrence_interval: e.target.value })
                    }
                  />
                </div>
              )}
              <div className="actions-row">
                <button className="btn btn-primary" type="submit">
                  {form.id ? 'Update Reminder' : 'Add Reminder'}
                </button>
                {form.id && (
                  <button
                    className="btn btn-secondary"
                    type="button"
                    onClick={() => setForm(EMPTY_CUSTOM_FORM)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {customs.map((item) => (
              <div className="card" key={item.id}>
                <div className="card-header">
                  <span className="card-title">{item.title}</span>
                  <span className={`status-pill ${item.enabled ? 'on' : ''}`}>
                    {item.recurrence_type}
                  </span>
                </div>
                <p style={{ fontSize: 13, marginBottom: 10 }}>{item.message}</p>
                <div className="actions-row">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleCustomEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleCustomDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {section === 'startup' && (
          <>
            <h1 className="section-title">Startup Settings</h1>
            <p className="section-subtitle">Manage whether Attack launches with Windows.</p>
            <div className="card">
              <div className="toggle-row">
                <span>Start with Windows</span>
                <button className="btn btn-primary" onClick={handleStartupToggle}>
                  {settings.start_with_windows === 'true' ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>
          </>
        )}

        {section === 'about' && (
          <>
            <h1 className="section-title">About Attack</h1>
            <div className="card">
              <div className="card-title">Project Attack</div>
              <p style={{ fontSize: 13, marginTop: 6, color: '#5c3e28' }}>
                Version: {appInfo?.version || '0.1.0'}
              </p>
              <p style={{ fontSize: 13, marginTop: 4, color: '#5c3e28' }}>
                Electron: {appInfo?.electronVersion || '—'}
              </p>
              <p style={{ fontSize: 13, marginTop: 8, color: '#5c3e28' }}>
                A cozy Windows desktop virtual-cat companion built with Electron, React, and SQLite.
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default SettingsWindow;
