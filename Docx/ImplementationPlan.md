# PROJECT ATTACK
## IMPLEMENTATION PLAN (IP)

**Document Version:** 1.0  
**Project Duration:** 10 Development Days  
**Development Type:** Solo Development  
**Target Platform:** Windows 10 / Windows 11  
**Technology Stack:** Electron + React + JavaScript + SQLite  
**Packaging:** electron-builder

**Related Documents:**
- PRD v1.0
- TRD v1.0
- Application Flow Document v1.0
- UI/UX Design Brief v1.0
- Database Schema Document v1.0

---

# 1. Project Overview

## 1.1 Purpose

This document defines the implementation schedule for Project Attack.

The project will be developed over 10 days, following the requirements and architecture defined in the five previously approved documents.

The implementation plan divides development into manageable daily phases, with clearly defined tasks, dependencies, deliverables and testing checkpoints.

## 1.2 Main Development Objective

Develop a Windows desktop virtual-cat companion application featuring:

- A pixel-art virtual cat named Attack.
- Autonomous desktop behaviour.
- Desktop roaming and movement.
- Basic interactions with the cat.
- Cursor-follow mode.
- Preset reminders.
- Custom reminders.
- A separate settings window.
- Persistent local storage.
- Background application operation.
- Windows desktop packaging.

## 1.3 Development Principles

1. Follow the approved project documentation.
2. Complete core functionality before optional enhancements.
3. Develop and test features incrementally.
4. Keep the application lightweight.
5. Maintain secure Electron communication.
6. Preserve local user data.
7. Avoid unnecessary features outside the approved MVP.
8. Maintain a working application at the end of each development phase.

---

# 2. Technology Stack

| Component | Technology |
|---|---|
| Desktop framework | Electron |
| Frontend | React |
| Programming language | JavaScript |
| Database | SQLite |
| Database access | Node.js SQLite library |
| Application communication | Electron IPC |
| Desktop notifications | Electron Notifications |
| Animation | CSS / JavaScript / Sprite sheets |
| Native desktop integration | Windows APIs where required |
| Packaging | electron-builder |
| Version control | Git and GitHub |

## 2.1 Architecture

The implementation will follow this structure:

**Electron Main Process**
- Application lifecycle.
- Character window management.
- Settings window management.
- SQLite database access.
- Reminder scheduler.
- Desktop integration.
- Notification handling.

**Preload**
- Secure communication bridge.
- Restricted application APIs.
- Validated IPC exposure.

**React Renderer**
- Character display.
- Sprite animations.
- Speech bubbles.
- Settings interface.
- Reminder management interface.

**Local Database**
- Application settings.
- Preset reminders.
- Custom reminders.
- Reminder execution records.

---

# 3. Ten-Day Development Roadmap

| Day | Development Phase | Main Deliverable |
|---|---|---|
| 01 | Project Initialization | Working project foundation |
| 02 | Database and Core Architecture | SQLite integration |
| 03 | Character Assets and Animation | Animated Attack |
| 04 | Autonomous Behaviour | Independent cat behaviour |
| 05 | Desktop Movement and Integration | Desktop roaming |
| 06 | Cat Interactions | Click and cursor-follow |
| 07 | Preset Reminder System | Drink Water and Stretch |
| 08 | Settings and Custom Reminders | Complete settings functionality |
| 09 | Integration and Testing | Stable integrated application |
| 10 | Packaging and Release | Windows installer |

---

# 4. Detailed Daily Implementation Plan

# DAY 01 — Project Initialization

**Phase:** Development Foundation

## Objective

Create the Electron + React project and establish the basic application architecture.

## Tasks

### 1.1 Development Environment

- Verify Node.js and npm.
- Set up the project directory.
- Initialize Git.
- Create the GitHub repository if not already created.
- Configure the development environment.

### 1.2 Electron Setup

- Install Electron.
- Create the Electron main process.
- Configure the preload script.
- Establish the React renderer.
- Configure the development startup command.

### 1.3 Project Structure

Create the initial folder structure:

```text
project-attack/
│
├── electron/
│   ├── main.js
│   ├── preload.js
│   ├── windows/
│   ├── services/
│   └── database/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── animations/
│   ├── styles/
│   └── App.jsx
│
├── public/
│
├── package.json
└── README.md
```

The structure may be adjusted to match the final build configuration while preserving the separation between main-process and renderer responsibilities.

### 1.4 Basic Application Window

- Create the transparent character window.
- Configure frameless window behaviour.
- Remove unnecessary window decorations.
- Confirm the renderer loads successfully.

### Deliverables

- Electron + React application.
- Working development environment.
- Initial project structure.
- Transparent character window.
- GitHub repository initialized.

### Dependencies

None.

### Completion Check

- Application starts successfully.
- React renders inside Electron.
- Main and renderer processes communicate through the secure preload bridge.
- No unnecessary Node.js access is exposed to the renderer.

---

# DAY 02 — Database and Core Architecture

**Phase:** Backend Foundation

## Objective

Implement the approved SQLite database schema and establish the application's core services.

## Tasks

### 2.1 SQLite Integration

- Install the selected SQLite library.
- Create the database connection service.
- Store attack.db in Electron's user data directory.
- Enable required SQLite settings.
- Implement database initialization.

### 2.2 Database Tables

Create all four approved tables:

- app_settings
- preset_reminders
- custom_reminders
- reminder_executions

### 2.3 Database Initialization

- Create tables automatically.
- Create required indexes.
- Initialize default application settings.
- Insert the two preset reminder records.
- Implement schema version management.

### 2.4 Application Services

Create initial service modules for:

- Settings management.
- Reminder management.
- Database access.
- Application state management.

### 2.5 Secure IPC

- Create approved IPC communication channels.
- Validate incoming requests.
- Expose restricted methods through preload.
- Prevent direct database access from React.

### Deliverables

- Working SQLite connection.
- Four database tables.
- Initial settings.
- Drink Water and Stretch records.
- Database service.
- Secure IPC foundation.

### Dependencies

Day 01 must be completed.

### Completion Check

- Database initializes successfully.
- Existing database data is preserved.
- Default records are created only when missing.
- Database queries work.
- Renderer cannot directly access SQLite.

---

# DAY 03 — Character Assets and Animation

**Phase:** Character Development

## Objective

Bring Attack's approved pixel-art character design into the application.

## Tasks

### 3.1 Character Asset Preparation

Prepare transparent PNG assets or sprite sheets.

The character must preserve the approved appearance:

- Light caramel brown fur.
- Dark brown tabby stripes.
- Dark brown eyes.
- Slim, normal-sized body.
- Cream chest and paw accents.
- Fluffy striped tail.
- 16-bit pixel-art style.

### 3.2 Animation Preparation

Prepare the required animation states:

1. Idle.
2. Walking.
3. Sitting.
4. Sleeping.
5. Stretching.
6. Playing.
7. Watching.
8. Climbing.
9. Following.

### 3.3 Animation Implementation

- Create the sprite rendering component.
- Implement frame switching.
- Configure animation speed.
- Implement transparent backgrounds.
- Support horizontal flipping for movement direction.
- Ensure animations transition smoothly.

### 3.4 Character Window

- Position Attack inside the transparent window.
- Configure appropriate character display size.
- Remove visible backgrounds and borders.
- Ensure the character remains visually consistent.

### Deliverables

- Character asset collection.
- Sprite rendering component.
- Initial animation system.
- Transparent character window displaying Attack.

### Dependencies

Day 01 must be completed.

### Completion Check

- Character assets load correctly.
- Transparency works.
- Animation frames display in the correct order.
- Character appearance remains consistent across animations.
- No unwanted backgrounds or visual artifacts appear.

---

# DAY 04 — Autonomous Behaviour System

**Phase:** Cat Behaviour Development

## Objective

Implement Attack's independent behaviour engine.

## Tasks

### 4.1 Behaviour Engine

Create a behaviour manager responsible for choosing and controlling autonomous states.

Implement the approved states:

- IDLE
- WALKING
- SITTING
- SLEEPING
- STRETCHING
- PLAYING
- WATCHING
- CLIMBING
- FOLLOWING
- MESSAGE

### 4.2 Behaviour Selection

- Implement random behaviour selection.
- Configure behaviour durations.
- Add appropriate transition delays.
- Avoid excessively frequent state changes.
- Prevent conflicting behaviours.

### 4.3 Behaviour Animation Mapping

Connect each behaviour to its corresponding sprite animation.

### 4.4 Pause and Resume

- Implement pause functionality.
- Prevent autonomous behaviour changes while paused.
- Resume autonomous behaviour when requested.

### 4.5 Behaviour Testing

Check that:

- Idle behaviour works.
- Walking works.
- Sitting and sleeping work.
- Stretching and playing work.
- Watching behaviour works.
- State transitions do not conflict.

### Deliverables

- Autonomous behaviour engine.
- Behaviour state management.
- Random behaviour selection.
- Pause and resume functionality.
- Working animation transitions.

### Dependencies

Day 03 must be completed.

### Completion Check

Attack can independently change behaviours without requiring user interaction.

---

# DAY 05 — Desktop Movement and Integration

**Phase:** Windows Desktop Integration

## Objective

Allow Attack to move around the desktop and investigate application-window climbing.

## Tasks

### 5.1 Desktop Movement

- Implement character window movement.
- Configure movement boundaries.
- Detect screen dimensions.
- Prevent Attack from moving outside the usable desktop area.
- Support multiple displays where practical.

### 5.2 Movement Behaviour

- Connect walking animation to movement.
- Change facing direction.
- Implement movement pauses.
- Add random roaming destinations.
- Ensure movement does not appear mechanical.

### 5.3 Desktop Interaction

- Implement character repositioning where supported.
- Keep the character window transparent.
- Maintain appropriate window layering.
- Ensure other desktop applications remain usable.

### 5.4 Application Window Detection

Investigate Windows desktop integration for:

- Enumerating visible application windows.
- Retrieving application-window boundaries.
- Identifying usable window surfaces.
- Calculating safe movement paths.
- Supporting basic window-edge interaction.

### 5.5 Window Climbing Investigation

Attempt a basic climbing or edge-perching behaviour using available Windows integration.

If reliable climbing cannot be achieved within this phase:

- Retain desktop roaming.
- Implement safe boundary-based movement.
- Use a simpler perching or sitting behaviour near suitable boundaries.
- Document the limitation.

### Deliverables

- Desktop roaming.
- Movement boundaries.
- Direction changes.
- Transparent window integration.
- Basic window detection investigation.
- Climbing implementation or documented fallback.

### Dependencies

Days 03 and 04 must be completed.

### Completion Check

Attack moves around the desktop without disappearing, becoming trapped or interfering with normal desktop usage.

---

# DAY 06 — Cat Interactions and Context Menu

**Phase:** Interaction Development

## Objective

Implement the approved single-click, double-click, cursor-follow and context-menu functionality.

## Tasks

### 6.1 Single-Click Interaction

- Detect a single click.
- Display a randomly selected predefined message.
- Show a temporary speech bubble.
- Automatically dismiss the message.
- Return to the previous or autonomous behaviour.

### 6.2 Double-Click Interaction

- Detect double-clicks correctly.
- Prevent the single-click action from firing for a double-click.
- Select a random follow duration between 45 and 60 seconds.
- Activate FOLLOWING state.
- Track the mouse cursor.
- Move Attack toward the cursor.
- Stop automatically after the selected duration.
- Return to autonomous behaviour.

### 6.3 Interaction Conflict Handling

- Cancel pending single-click actions when a double-click is detected.
- Prevent overlapping follow sessions.
- Handle pause and resume correctly.
- Avoid conflicting animation states.

### 6.4 Context Menu

Implement:

- Open Settings.
- Pause/Resume Cat.
- Hide/Show Cat.
- Manage Reminders.
- Exit Application.

### 6.5 Window Management

- Implement show and hide behaviour.
- Open the settings window separately.
- Keep the background application running when settings are closed.
- Support explicit application exit.

### Deliverables

- Single-click messages.
- Double-click cursor-follow mode.
- Random 45–60-second follow duration.
- Context menu.
- Settings window launch.
- Pause, hide and exit controls.

### Dependencies

Days 03, 04 and 05 must be completed.

### Completion Check

All approved cat interactions work independently and do not conflict with autonomous behaviour.

---

# DAY 07 — Preset Reminder System

**Phase:** Reminder Development

## Objective

Implement the two predefined reminder categories and their scheduling functionality.

## Tasks

### 7.1 Reminder Manager

Create the reminder manager service.

It must:

- Retrieve preset reminders.
- Check enabled status.
- Read configured intervals.
- Calculate next execution times.
- Manage reminder scheduling.

### 7.2 Drink Water Reminder

Implement:

- Enable/disable control.
- Configurable interval.
- Editable message.
- Persistent settings.
- Notification delivery.

### 7.3 Stretch Reminder

Implement:

- Enable/disable control.
- Configurable interval.
- Editable message.
- Persistent settings.
- Notification delivery.

### 7.4 Notification Integration

- Integrate Electron Notifications.
- Display reminder messages.
- Handle notification delivery errors.
- Ensure reminders work independently of cat behaviour.

### 7.5 Execution Records

- Record scheduled reminder occurrences.
- Track delivery status.
- Prevent duplicate execution records.
- Update next_run_at.
- Implement missed-reminder recovery.

### 7.6 Background Operation

Confirm reminders continue when:

- Attack is sleeping.
- Attack is idle.
- Attack is paused.
- The settings window is closed.
- The application is minimized or hidden.

### Deliverables

- Reminder manager.
- Drink Water reminder.
- Stretch reminder.
- Configurable intervals and messages.
- Windows notifications.
- Reminder execution tracking.

### Dependencies

Day 02 must be completed.

### Completion Check

Both preset reminders can be configured and delivered independently of Attack's animation and behaviour states.

---

# DAY 08 — Settings and Custom Reminders

**Phase:** Application Configuration

## Objective

Implement the separate settings interface and custom reminder management.

## Tasks

### 8.1 Settings Window

Create the settings interface following the approved UI/UX Design Brief.

Implement these sections:

- Overview.
- General Settings.
- Cat Behaviour.
- Reminders.
- Custom Reminders.
- Startup Settings.
- About Attack.

### 8.2 General Settings

- Implement available application preferences.
- Configure cat visibility.
- Configure pause and resume controls.
- Persist supported settings.
- Restore saved preferences after restarting.

### 8.3 Cat Behaviour Settings

- Implement available behaviour controls.
- Connect settings to the behaviour engine.
- Save configuration changes.

Only controls supported by the approved design should be included in the MVP.

### 8.4 Preset Reminder Interface

- Display Drink Water and Stretch cards.
- Add enable/disable controls.
- Add interval configuration.
- Add message editing.
- Display current reminder status.

### 8.5 Custom Reminder Management

Implement:

- Create reminder.
- Edit reminder.
- Delete reminder.
- Enable reminder.
- Disable reminder.
- Configure date and time.
- Configure recurrence.
- Display saved reminders.

### 8.6 Recurrence Support

Support:

- One-time.
- Daily.
- Weekly.
- Interval-based recurrence.

### 8.7 Persistence

- Save settings.
- Save reminder changes.
- Restore information after restarting.
- Update the reminder scheduler after changes.

### Deliverables

- Complete settings window.
- General settings.
- Cat behaviour settings.
- Preset reminder interface.
- Custom reminder creation.
- Custom reminder editing and deletion.
- Recurrence configuration.

### Dependencies

Days 02, 04, 06 and 07 must be completed.

### Completion Check

The settings interface works independently of the character window, and all reminder changes persist after restarting the application.

---

# DAY 09 — Integration and Testing

**Phase:** Stabilization

## Objective

Integrate all completed modules and verify that the application behaves reliably.

## Tasks

### 9.1 Full Application Integration

Integrate:

- Electron main process.
- React renderer.
- Character animation.
- Behaviour engine.
- Desktop movement.
- Interaction system.
- Settings window.
- Reminder manager.
- SQLite database.
- Windows notifications.

### 9.2 Functional Testing

Test:

- Application startup.
- Application shutdown.
- Character visibility.
- Character movement.
- Autonomous behaviours.
- Single-click messages.
- Double-click detection.
- Cursor-follow duration.
- Context menu.
- Settings navigation.
- Preset reminders.
- Custom reminders.
- Reminder recurrence.
- Database persistence.

### 9.3 Edge Case Testing

Test:

- Rapid clicking.
- Double-click cancellation.
- Pausing during movement.
- Hiding the character.
- Closing the settings window.
- Restarting the application.
- Missed reminders.
- Disabled reminders.
- Invalid reminder data.
- Duplicate notification prevention.

### 9.4 Performance Testing

Check:

- CPU usage.
- Memory usage.
- Animation smoothness.
- Background operation.
- Database responsiveness.
- Long-running application stability.

### 9.5 Error Handling

- Handle database errors.
- Handle invalid IPC requests.
- Handle missing assets.
- Handle notification failures.
- Handle unexpected window closure.
- Prevent application crashes where possible.

### 9.6 Bug Fixing

Prioritize:

1. Application crashes.
2. Data loss.
3. Reminder failures.
4. Interaction failures.
5. Desktop movement issues.
6. Visual inconsistencies.

### Deliverables

- Integrated application.
- Functional test results.
- Bug fixes.
- Stable MVP candidate.

### Dependencies

Days 01–08 must be completed.

### Completion Check

All critical MVP features work together without major blocking issues.

---

# DAY 10 — Packaging and Release

**Phase:** Final Delivery

## Objective

Build and verify a Windows desktop installer for Project Attack.

## Tasks

### 10.1 Application Preparation

- Review application configuration.
- Verify production build settings.
- Remove development-only configurations.
- Verify secure Electron settings.
- Check asset paths.
- Confirm database storage configuration.

### 10.2 Electron Packaging

Configure electron-builder.

Implement:

- Windows packaging.
- Application name and metadata.
- Application icon.
- Installer configuration.
- Required application resources.

### 10.3 Production Build

- Build the React frontend.
- Package the Electron application.
- Generate the Windows installer.
- Verify required files are included.

### 10.4 Installation Testing

Test:

- Fresh installation.
- Application startup.
- Character visibility.
- Settings persistence.
- Reminder scheduling.
- Windows notifications.
- Application exit.
- Reopening the application.

### 10.5 Update and Data Preservation

Verify that normal application updates do not overwrite the local database.

Check that application data is stored outside the installation directory.

### 10.6 Final Documentation

Prepare:

- Project README.
- Installation instructions.
- Application usage instructions.
- Technology stack information.
- Known limitations.
- Future enhancement ideas.

### Deliverables

- Windows installer.
- Production application build.
- Installation verification.
- Final README.
- Known limitations documentation.

### Dependencies

Day 09 must be completed.

### Completion Check

A working Windows installer is available and the packaged application passes the essential installation and functional checks.

---

# 5. Development Dependencies

The following table shows which development phases rely on earlier work.

| Day | Depends On |
|---|---|
| Day 01 | None |
| Day 02 | Day 01 |
| Day 03 | Day 01 |
| Day 04 | Day 03 |
| Day 05 | Days 03–04 |
| Day 06 | Days 03–05 |
| Day 07 | Day 02 |
| Day 08 | Days 02, 04, 06 and 07 |
| Day 09 | Days 01–08 |
| Day 10 | Day 09 |

Some work can proceed independently. For example, reminder development does not require the desktop movement system to be completed.

However, all modules must be integrated before final testing.

---

# 6. MVP Feature Priorities

To protect the 10-day schedule, features are divided into three priorities.

## Priority 1 — Essential MVP

These features must be completed.

- Transparent desktop cat.
- Approved character design.
- Basic sprite animations.
- Autonomous behaviour.
- Desktop roaming.
- Single-click messages.
- Double-click cursor-follow mode.
- Random 45–60-second follow duration.
- Context menu.
- Separate settings window.
- Drink Water reminder.
- Stretch reminder.
- Custom reminders.
- Local SQLite storage.
- Windows notifications.
- Background operation.
- Windows installer.

## Priority 2 — Important if Time Allows

- More polished animation transitions.
- Improved roaming behaviour.
- Basic window-edge perching.
- Better multiple-display handling.
- Additional error recovery.
- Improved notification presentation.

## Priority 3 — Future Enhancements

These are not required for the 10-day MVP.

- Advanced climbing across arbitrary application windows.
- Complex physics.
- More character skins.
- Additional reminder categories.
- Cloud synchronization.
- Multiple virtual pets.
- User accounts.
- Mobile companion application.
- Advanced AI-powered cat conversations.

---

# 7. Risk Management

| Risk | Impact | Mitigation |
|---|---|---|
| Advanced window climbing is difficult | High | Implement desktop roaming and basic perching fallback |
| Animation assets take longer to prepare | Medium | Prioritize essential animations first |
| Electron window positioning issues | High | Test movement early |
| Double-click detection conflicts with single-click | Medium | Implement delayed single-click handling |
| Reminder duplication | High | Use execution records and unique constraints |
| Notification failures | Medium | Add error handling and recovery |
| Database corruption | High | Implement safe database handling and backups |
| Packaging errors | High | Verify production builds before the final day |
| Performance problems | Medium | Keep animation and background services lightweight |

---

# 8. Daily Development Workflow

Each development day should follow this workflow:

1. Review the day's objective.
2. Check dependencies.
3. Implement the assigned tasks.
4. Run the application.
5. Test the completed functionality.
6. Fix blocking issues.
7. Verify that existing features still work.
8. Save progress in Git.
9. Update the implementation checklist.

Testing is part of daily development, not something postponed until Day 09.

---

# 9. Final MVP Acceptance Criteria

Project Attack will be considered ready for its MVP release when:

## Character

- Attack displays correctly on the Windows desktop.
- The approved pixel-art appearance is preserved.
- Essential animations work.
- Autonomous behaviour works.
- Desktop roaming works.

## Interactions

- Single-click displays a random message.
- Double-click activates cursor-follow mode.
- Follow duration is randomly selected between 45 and 60 seconds.
- Following stops automatically.
- Context menu functions work.

## Reminders

- Drink Water reminder works.
- Stretch reminder works.
- Both reminders are configurable.
- Custom reminders can be created, edited and deleted.
- Recurring reminders work.
- Notifications work independently of cat behaviour.

## Settings

- Settings open in a separate window.
- Closing settings does not terminate the background application.
- Settings persist after restarting.
- Pause, resume, hide and show controls work.

## Database

- SQLite initializes correctly.
- All four approved tables exist.
- Reminder records persist.
- Duplicate reminder occurrences are prevented.
- Local data survives normal application updates.

## Delivery

- Production build succeeds.
- Windows installer works.
- Installed application launches correctly.
- README and installation instructions are available.

---

# 10. Final Project Timeline

| Day | Main Focus | Expected Result |
|---|---|---|
| 01 | Foundation | Application starts |
| 02 | Database | Local storage works |
| 03 | Character | Attack appears and animates |
| 04 | Behaviour | Attack behaves independently |
| 05 | Desktop integration | Attack roams around desktop |
| 06 | Interactions | User can interact with Attack |
| 07 | Preset reminders | Both preset reminders work |
| 08 | Settings and custom reminders | Configuration is complete |
| 09 | Integration and testing | Stable MVP candidate |
| 10 | Packaging | Windows installer ready |

---

# 11. Final Implementation Statement

Project Attack will be developed as a lightweight Windows desktop virtual-cat companion using Electron, React, JavaScript and SQLite.

The development schedule prioritizes the character experience, autonomous behaviour, desktop interaction, reliable reminders, persistent settings and Windows packaging.

The 10-day schedule represents a focused MVP development target. Advanced desktop window climbing is subject to technical feasibility and will not compromise delivery of the essential application.

The final application should feel like a small, friendly cat living on the user's desktop—not a conventional productivity dashboard.

**Document Status:** Implementation Plan v1.0  
**Approval Status:** Awaiting approval  
**Next Phase:** Development — Day 01  
**Project Milestone:** Complete all six planning documents and begin implementation.