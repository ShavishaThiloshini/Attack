# PROJECT ATTACK
## APPLICATION FLOW DOCUMENT (AFD)

**Document Version:** 1.0  
**Related Documents:** PRD v1.0, TRD v1.0  
**Platform:** Windows 10/11  
**Application Type:** Desktop Companion  
**Development Duration:** 10-Day MVP Target

---

# 1. Introduction

## 1.1 Purpose

This document defines the complete application workflows and user interaction flows for Project Attack.

It describes how the application behaves from startup to shutdown, including autonomous cat activities, desktop movement, mouse interactions, reminders, settings and background services.

## 1.2 Application Concept

Attack is a pixel-art desktop cat companion that operates independently on the Windows desktop.

The character performs different activities, responds to mouse interactions and provides wellness reminders.

The application must operate without requiring the user to keep a traditional application dashboard open.

## 1.3 Main Application Flow Categories

The application consists of the following main flows:

1. Application Startup Flow
2. Main Desktop Experience Flow
3. Autonomous Cat Behaviour Flow
4. Desktop Movement Flow
5. Single-Click Interaction Flow
6. Double-Click and Cursor-Follow Flow
7. Reminder System Flow
8. Custom Reminder Management Flow
9. Settings Management Flow
10. Application Background and Shutdown Flow

---

# 2. Application Startup Flow

## 2.1 Startup Process

When the user launches Attack, the application must initialize its services and display the cat.

### Startup Sequence

1. User launches Attack.
2. Electron initializes.
3. Main process starts.
4. Database connection is initialized.
5. Application settings are loaded.
6. Preset reminder configurations are loaded.
7. Custom reminders are retrieved.
8. Reminder scheduler is initialized.
9. Character window is created.
10. Animation controller is initialized.
11. Cat behaviour engine starts.
12. Attack appears on the desktop.
13. Autonomous behaviour begins.

### Startup Flow Diagram

```mermaid
flowchart TD
    A["Launch Attack"] --> B["Initialize Electron"]
    B --> C["Initialize SQLite"]
    C --> D["Load Settings"]
    D --> E["Load Reminder Records"]
    E --> F["Initialize Reminder Scheduler"]
    F --> G["Create Character Window"]
    G --> H["Initialize Animation Engine"]
    H --> I["Start Behaviour Engine"]
    I --> J["Display Attack"]
    J --> K["Begin Autonomous Behaviour"]
```

## 2.2 Startup Error Handling

If the database cannot be initialized:

- Display an appropriate error message.
- Avoid silently discarding existing data.
- Provide a controlled recovery process.
- Do not permanently crash the character process where recovery is possible.

If a reminder fails to load:

- Log the error.
- Continue loading other valid reminders.
- Keep the character operational.

---

# 3. Main Desktop Experience Flow

## 3.1 Main Experience

After startup, Attack appears directly on the Windows desktop.

The user does not need to open a dashboard to see the character.

### Main Experience Sequence

1. Attack appears in a suitable desktop position.
2. Idle animation begins.
3. Behaviour engine selects an activity.
4. Attack performs the selected activity.
5. User may interact with Attack.
6. Attack returns to autonomous behaviour when the interaction ends.

## 3.2 Desktop Interaction Options

The user can:

- Single-click Attack.
- Double-click Attack.
- Drag Attack to another position.
- Right-click Attack.
- Open the settings interface.
- Pause or resume the cat.
- Hide or show the cat.

---

# 4. Autonomous Cat Behaviour Flow

## 4.1 Behaviour States

Attack will use the following states:

| State | Description |
|---|---|
| IDLE | Remains in one location. |
| WALKING | Moves around the desktop. |
| SITTING | Sits quietly. |
| SLEEPING | Takes a nap. |
| STRETCHING | Stretches after resting. |
| PLAYING | Performs playful movements. |
| WATCHING | Looks around curiously. |
| CLIMBING | Climbs across supported application windows. |
| FOLLOWING | Follows the desktop cursor. |
| MESSAGE | Displays an interaction message. |

## 4.2 Autonomous Behaviour Sequence

1. Behaviour engine starts.
2. Attack enters IDLE.
3. The engine waits for a randomized interval.
4. A suitable activity is selected.
5. The animation controller plays the corresponding animation.
6. The activity completes.
7. Attack returns to an idle or transition state.
8. The engine selects another activity.

The behaviour engine must prevent conflicting activities.

## 4.3 Behaviour Transition Examples

### Walking

- Select a suitable desktop destination.
- Determine movement direction.
- Play the walking animation.
- Move Attack gradually.
- Stop when the destination is reached.
- Return to an idle state.

### Sitting

- Stop movement.
- Play the sitting animation.
- Allow occasional tail movement.
- Remain seated for a randomized duration.
- Return to autonomous behaviour.

### Sleeping

- Transition into the sleeping animation.
- Remain asleep for a randomized duration.
- Display a gentle breathing animation.
- Wake up.
- Play stretching animation.
- Return to autonomous behaviour.

### Playing

- Select a playful activity.
- Play the corresponding animation.
- Complete the activity.
- Return to autonomous behaviour.

### Watching

- Pause movement.
- Play a curious looking-around animation.
- Remain briefly.
- Resume normal activities.

---

# 5. Desktop Movement Flow

## 5.1 Autonomous Roaming

Attack must be able to move around the desktop independently.

### Movement Sequence

1. Behaviour engine selects WALKING.
2. Desktop Controller checks the available screen boundaries.
3. A destination is selected.
4. Movement direction is calculated.
5. Appropriate animation is selected.
6. Character position is updated.
7. Movement continues until the destination is reached.
8. Character enters an idle or transition state.

## 5.2 Boundary Handling

Attack must:

- Remain within supported display boundaries.
- Avoid moving completely outside the visible desktop.
- Handle different screen resolutions.
- Support multiple monitors where practical.
- Recalculate boundaries when display configuration changes.

## 5.3 Manual Repositioning

1. User presses and drags Attack.
2. Automatic movement temporarily pauses.
3. Character position follows the drag operation.
4. User releases the mouse.
5. The new position is accepted.
6. Autonomous behaviour resumes.

---

# 6. Application Window Climbing Flow

## 6.1 Window Detection

The Desktop Controller must identify supported visible application windows through Windows integration.

## 6.2 Climbing Sequence

1. Attack approaches a suitable application window.
2. Desktop Controller obtains its boundaries.
3. A suitable climbing path is calculated.
4. Attack changes to the CLIMBING state.
5. Climbing animation begins.
6. Character position is updated along the selected path.
7. Attack reaches a suitable destination.
8. Character returns to an appropriate autonomous activity.

## 6.3 Fallback Behaviour

If no suitable window or climbing path is available:

- Attack continues ordinary desktop roaming.
- The behaviour engine must not become stuck.
- The character must not disappear behind inaccessible windows.

Window climbing is an advanced Windows integration feature and must be tested independently.

---

# 7. Single-Click Interaction Flow

## 7.1 Interaction Description

When the user single-clicks Attack, a small speech bubble appears containing a random predefined message.

## 7.2 Interaction Sequence

1. User single-clicks Attack.
2. Interaction Controller records the click.
3. The double-click detection interval is checked.
4. If no second click occurs, the single-click action is confirmed.
5. A random message is selected.
6. Attack enters the MESSAGE state.
7. Speech bubble appears.
8. Message remains visible temporarily.
9. Speech bubble closes.
10. Attack returns to its previous or autonomous behaviour.

## 7.3 Message Collection

Initial example messages:

- Meow! What are you doing?
- Hey! Look at me!
- I'm just chilling here.
- Don't forget to smile!
- A little break would be nice.
- Hey human, I'm here!

Messages must remain friendly and appropriate.

## 7.4 Interaction Rules

- A single click must display only one message.
- Repeated rapid clicks must not create excessive popups.
- Double-click must not accidentally trigger the single-click action.
- Message display must not permanently interrupt autonomous behaviour.

---

# 8. Double-Click and Cursor-Follow Flow

## 8.1 Interaction Description

Double-clicking Attack activates a temporary cursor-following mode.

Attack follows the user's desktop cursor for a randomly selected duration between 45 and 60 seconds.

## 8.2 Follow Mode Sequence

1. User double-clicks Attack.
2. Interaction Controller identifies the double-click.
3. Single-click action is cancelled for that click sequence.
4. FOLLOWING state is activated.
5. A random duration is selected between 45 and 60 seconds.
6. Desktop cursor position is tracked.
7. Attack moves towards the cursor.
8. Running animation is displayed.
9. Follow duration is monitored.
10. Follow mode expires.
11. Cursor tracking stops.
12. Attack returns to autonomous behaviour.

## 8.3 Follow Mode Rules

- Follow duration must never be less than 45 seconds.
- Follow duration must never exceed 60 seconds.
- The duration is randomized for each activation.
- Cursor tracking must stop automatically.
- The application must clean up temporary tracking resources.
- Follow mode must not interfere unnecessarily with normal desktop usage.

## 8.4 Follow Mode Flow Diagram

```mermaid
flowchart TD
    A["Double-click Attack"] --> B["Detect Double-click"]
    B --> C["Cancel Single-click Action"]
    C --> D["Activate FOLLOWING State"]
    D --> E["Select Random Duration: 45-60 Seconds"]
    E --> F["Track Cursor Position"]
    F --> G["Move Attack Towards Cursor"]
    G --> H{"Duration Expired?"}
    H -->|No| F
    H -->|Yes| I["Stop Cursor Tracking"]
    I --> J["Return to Autonomous Behaviour"]
```

---

# 9. Reminder System Flow

## 9.1 Reminder Categories

The reminder system will contain:

### Preset Reminders

1. Drink Water
2. Stretch

### Custom Reminders

Users can create their own reminder titles, messages and schedules.

No other preset reminder categories are included.

## 9.2 Reminder Initialization

When the application starts:

1. Reminder Manager loads saved reminder records.
2. Enabled preset reminders are retrieved.
3. Enabled custom reminders are retrieved.
4. Scheduler calculates the next execution time.
5. Valid reminders are registered.
6. Background scheduling begins.

## 9.3 Drink Water Reminder Flow

1. Reminder scheduler monitors the next execution time.
2. Scheduled time is reached.
3. Reminder enabled status is checked.
4. If enabled, notification is prepared.
5. Desktop notification is displayed.
6. Next reminder time is calculated.
7. Reminder is scheduled again.

If disabled, the reminder is not delivered.

## 9.4 Stretch Reminder Flow

The stretch reminder follows the same scheduling workflow.

The notification must clearly communicate that the user should take a short stretching break.

## 9.5 Custom Reminder Creation Flow

1. User opens Settings.
2. User selects Custom Reminders.
3. User selects Add Reminder.
4. Reminder creation form appears.
5. User enters a title.
6. User enters a message.
7. User selects date and time.
8. User selects recurrence where applicable.
9. User saves the reminder.
10. Input is validated.
11. Reminder is stored in SQLite.
12. Scheduler registers the reminder.
13. Reminder appears in the custom reminder list.

## 9.6 Custom Reminder Editing Flow

1. User opens the custom reminder list.
2. User selects an existing reminder.
3. User chooses Edit.
4. Existing information is loaded.
5. User updates the required fields.
6. Updated data is validated.
7. Database record is updated.
8. Previous schedule is replaced.
9. New schedule is registered.

## 9.7 Custom Reminder Deletion Flow

1. User selects a custom reminder.
2. User chooses Delete.
3. A confirmation prompt is displayed.
4. User confirms deletion.
5. Reminder is removed from SQLite.
6. Its scheduled execution is cancelled.
7. The updated reminder list is displayed.

## 9.8 Missed Reminder Handling

If the application was closed or unavailable when a reminder was scheduled:

- The scheduler must compare the saved reminder time with the current time.
- Expired one-time reminders must not create misleading repeated notifications.
- Recurring reminders should calculate their next valid occurrence.
- Duplicate notifications must be prevented.
- Missed reminders must follow a consistent delivery policy.

---

# 10. Settings Management Flow

## 10.1 Opening Settings

1. User right-clicks Attack.
2. Context menu appears.
3. User selects Open Settings.
4. Electron opens the settings window.
5. React renders the settings interface.
6. Saved preferences are loaded.

## 10.2 Settings Navigation

The settings interface contains:

- General Settings
- Cat Behaviour
- Reminder Settings
- Custom Reminders
- Startup Settings
- About Application

## 10.3 Cat Behaviour Settings

The user can:

- Pause Attack.
- Resume Attack.
- Hide Attack.
- Show Attack.

When paused, autonomous movement and behaviour scheduling must stop.

Reminder scheduling should continue independently.

## 10.4 Reminder Settings

The user can:

- Enable or disable Drink Water.
- Enable or disable Stretch.
- Configure reminder intervals.
- Customize reminder messages.
- Manage custom reminders.

## 10.5 Startup Settings

The user can enable or disable automatic startup with Windows.

The application must apply the setting and preserve the preference.

---

# 11. Background Operation Flow

## 11.1 Background Operation

The application must continue running after the settings window closes.

### Sequence

1. User opens Settings.
2. User makes changes.
3. Settings are saved.
4. User closes Settings.
5. Settings window closes.
6. Main process remains active.
7. Attack remains visible.
8. Reminder scheduler continues.
9. Autonomous behaviour continues unless paused.

## 11.2 Application Exit

When the user selects Exit:

1. Application begins controlled shutdown.
2. Autonomous movement stops.
3. Cursor tracking is stopped.
4. Reminder scheduling timers are cleaned up.
5. Required settings are saved.
6. Database connections are closed.
7. Character window is destroyed.
8. Settings window is destroyed.
9. Electron application exits.

---

# 12. Application Flow Summary

The main application is divided into three independent operating areas.

### A. Character System

- Character initialization.
- Autonomous behaviour.
- Desktop roaming.
- Window climbing.
- Mouse interactions.
- Cursor-follow mode.
- Animation transitions.

### B. Reminder System

- Reminder initialization.
- Preset scheduling.
- Custom reminder management.
- Notification delivery.
- Recurrence management.
- Missed reminder handling.

### C. Application Management

- Startup and initialization.
- Settings management.
- Database operations.
- Background operation.
- Windows startup.
- Controlled shutdown.

These systems must communicate without unnecessarily blocking one another.

---

# 13. Error Handling

The application must handle:

- Invalid reminder information.
- Database initialization errors.
- Notification failures.
- Missing animation assets.
- Invalid cursor coordinates.
- Unsupported window-climbing targets.
- Display configuration changes.
- Interrupted application startup.
- Unexpected background service errors.

An error in one subsystem should not unnecessarily terminate the entire application.

---

# 14. Application Completion Criteria

The application flow implementation will be accepted when:

1. Startup follows the defined sequence.
2. Attack appears correctly on the desktop.
3. Autonomous behaviours operate independently.
4. Desktop movement works.
5. Window climbing works where supported.
6. Single-click displays a random message.
7. Double-click activates follow mode.
8. Follow mode ends after 45–60 seconds.
9. Drink-water reminders execute.
10. Stretch reminders execute.
11. Custom reminders can be created, edited and deleted.
12. Settings persist.
13. Background operation continues when settings close.
14. Application shutdown cleans up background resources.

---

# 15. Final Application Flow Definition

Project Attack operates through three connected systems: the autonomous character system, the reminder system and the desktop application management system.

The character system provides the main interactive experience, while the reminder system operates independently in the background.

The application management system coordinates startup, settings, storage and shutdown.

The final experience should feel natural, lightweight and non-intrusive.

**Document Status:** AFD v1.0  
**Related Documents:** PRD v1.0, TRD v1.0  
**Next Document:** UI/UX Design Brief