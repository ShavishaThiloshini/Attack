# PROJECT ATTACK
## Technical Requirements Document (TRD)

**Document Version:** 1.0  
**Related Document:** PRD v1.0  
**Platform:** Windows 10/11  
**Application Type:** Desktop Background Companion  
**Development Duration:** 10-Day MVP Target  
**Development Approach:** Solo Development

---

# 1. Technical Overview

## 1.1 Purpose

This document defines the technical architecture, development technologies, software components, communication methods, database integration, animation implementation and desktop integration requirements for Project Attack.

The system will be developed using Electron and React with JavaScript.

The application will operate as a lightweight Windows desktop application, displaying an animated pixel-art cat while maintaining background services for autonomous behaviours and reminders.

## 1.2 Technology Stack

| Technology | Purpose |
|---|---|
| Electron | Desktop application framework |
| React | User interface development |
| JavaScript | Application logic |
| HTML5 | UI structure |
| CSS3 | Styling and animations |
| SQLite | Local data storage |
| Electron IPC | Secure process communication |
| Electron Notifications | Desktop notifications |
| HTML Canvas / Sprite Rendering | Character animation |
| Windows APIs | Advanced desktop integration |
| electron-builder | Windows application packaging |

## 1.3 Development Environment

Required development tools:

- Node.js LTS
- npm
- Visual Studio Code
- Git
- GitHub
- Windows 10 or Windows 11
- Pixel-art editor such as Piskel or Aseprite

The application must be developed and tested on Windows.

---

# 2. System Architecture

## 2.1 Architecture Overview

The application will use Electron's multi-process architecture.

It will contain:

1. Main Process
2. Preload Process
3. Renderer Process
4. Local Database
5. Background Services

### Main Process

Responsibilities:

- Application lifecycle management.
- Creating and managing desktop windows.
- Handling native desktop interactions.
- Managing application startup.
- Registering IPC communication handlers.
- Scheduling background reminder services.
- Managing native notifications.

### Preload Process

Responsibilities:

- Exposing approved application functions.
- Providing secure communication between React and Electron.
- Preventing unrestricted Node.js access from the renderer.
- Validating communication interfaces.

### Renderer Process

Responsibilities:

- Displaying Attack.
- Rendering pixel-art animations.
- Managing character interaction UI.
- Displaying speech bubbles.
- Rendering settings and reminder interfaces.
- Handling user interactions.

### Background Services

Responsibilities:

- Cat behaviour scheduling.
- Reminder scheduling.
- Cursor tracking.
- Desktop position updates.
- Notification delivery.

### Local Database

Responsibilities:

- Storing application settings.
- Storing reminder configurations.
- Storing custom reminder records.
- Persisting reminder schedules.

---

# 3. System Architecture Diagram

```mermaid
flowchart TD
    A["Project Attack"] --> B["Electron Main Process"]
    A --> C["React Renderer"]
    B --> D["Preload Layer"]
    D --> E["Secure IPC Communication"]
    E --> C

    B --> F["Desktop Window Manager"]
    B --> G["Background Services"]
    B --> H["Database Manager"]

    G --> I["Cat Behaviour Engine"]
    G --> J["Reminder Scheduler"]
    G --> K["Cursor Tracker"]

    I --> L["Animation Controller"]
    L --> C

    J --> M["Notification Manager"]
    M --> N["Windows Notifications"]

    H --> O["SQLite Database"]
```

---

# 4. Electron Application Requirements

## 4.1 Main Application Window

The character window must:

- Be transparent.
- Have no operating-system window frame.
- Remain above ordinary application windows.
- Support positioning changes.
- Support click-through behaviour only where appropriate.
- Avoid stealing keyboard focus.
- Support controlled resizing.
- Handle display boundaries.

The character window should be separate from the settings window.

## 4.2 Character Window

Recommended initial configuration:

- Transparent background.
- Frameless window.
- Always-on-top behaviour.
- Initially non-resizable by the user.
- No unnecessary title bar.
- Background interaction enabled.

The window must support appropriate mouse interaction without blocking the user's normal desktop usage.

## 4.3 Settings Window

A separate settings window will be created.

It should:

- Open when requested through the context menu.
- Allow reminder configuration.
- Allow application settings changes.
- Support custom reminder management.
- Close independently without terminating the background application.

---

# 5. Pixel-Art Animation System

## 5.1 Animation Technology

The character animation system will use sprite sheets.

A sprite sheet contains multiple frames of the same character.

The renderer will display individual frames sequentially to create movement.

Recommended implementation:

- PNG sprite sheets.
- Transparent backgrounds.
- Consistent frame dimensions.
- JavaScript animation controller.
- CSS or Canvas-based rendering.

The initial character frame target is 64 × 64 pixels, subject to final artwork proportions.

## 5.2 Required Animation Assets

| Asset Folder | Required Animations |
|---|---|
| idle | Blinking, breathing, looking around |
| walking | Walking left and right |
| sitting | Sitting and tail movement |
| sleeping | Sleeping and breathing |
| stretching | Stretching after waking |
| playing | Jumping and playing |
| climbing | Climbing movements |
| following | Running and following |

All animation assets must preserve the official Attack character reference.

## 5.3 Animation Controller

The animation controller must:

1. Receive the current character state.
2. Identify the appropriate sprite sheet.
3. Load the required animation frames.
4. Display frames sequentially.
5. Handle animation completion.
6. Support looping animations.
7. Support transitions between animation states.

Animations should be paused or reduced when unnecessary to minimize resource usage.

---

# 6. Cat Behaviour Engine

## 6.1 State Management

The Cat Behaviour Engine will control Attack's autonomous actions.

Initial states:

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

## 6.2 State Transition Requirements

The engine must:

- Select activities based on configured behaviour rules.
- Use randomized idle intervals.
- Prevent conflicting states.
- Support temporary interaction states.
- Return to autonomous behaviour after interactions.
- Stop unnecessary movement while paused.

## 6.3 Autonomous Behaviour Logic

The engine should use a controlled state machine rather than unrelated animation timers.

Example:

```javascript
const CAT_STATES = {
  IDLE: "idle",
  WALKING: "walking",
  SITTING: "sitting",
  SLEEPING: "sleeping",
  STRETCHING: "stretching",
  PLAYING: "playing",
  WATCHING: "watching",
  CLIMBING: "climbing",
  FOLLOWING: "following",
  MESSAGE: "message"
};
```

State transitions must be centralized to avoid inconsistent behaviour.

---

# 7. Desktop Movement and Window Integration

## 7.1 Desktop Positioning

The Desktop Controller must:

- Retrieve the current character window position.
- Update its screen coordinates.
- Keep the character within supported display boundaries.
- Handle multiple monitors where practical.
- Avoid unexpected screen jumps.

## 7.2 Autonomous Movement

Attack should:

1. Select a suitable destination.
2. Determine movement direction.
3. Select the appropriate walking animation.
4. Update desktop position gradually.
5. Stop when the destination is reached.
6. Select another activity.

## 7.3 Cursor Tracking

The application must obtain desktop cursor coordinates through supported Electron or Windows integration methods.

Cursor-follow mode must:

- Track the cursor position.
- Move Attack towards the cursor.
- Use appropriate running animations.
- Avoid unnecessary position updates.
- Stop after the selected duration.

## 7.4 Window Climbing

Window climbing requires additional Windows desktop integration.

The implementation should investigate:

- Enumerating visible application windows.
- Obtaining application-window boundaries.
- Detecting suitable climbing surfaces.
- Calculating movement paths.
- Positioning Attack relative to window boundaries.

This feature must not interfere with normal application input.

A fallback desktop-roaming mode must remain available if advanced window integration cannot be completed within the MVP deadline.

---

# 8. Interaction Management

## 8.1 Single-Click Detection

The interaction controller must:

- Detect a single click.
- Wait for the double-click detection interval before confirming it.
- Display a random message.
- Prevent repeated message popups from rapid clicks.
- Return to the previous behaviour.

## 8.2 Double-Click Detection

Double-click must:

- Take priority over the single-click action.
- Activate cursor-follow mode.
- Prevent the single-click action from executing for the same double-click sequence.

## 8.3 Follow Mode

The follow duration must be randomly selected between 45 and 60 seconds.

Example:

```javascript
const followDuration =
  Math.floor(Math.random() * 16) + 45;
```

The duration must be measured using a reliable timer.

After completion:

- Stop cursor tracking.
- Stop following animations.
- Return to autonomous behaviour.

---

# 9. Reminder System Architecture

## 9.1 Reminder Manager

The Reminder Manager will be responsible for:

- Loading saved reminders.
- Scheduling reminder execution.
- Checking reminder status.
- Handling recurring schedules.
- Preventing duplicate notifications.
- Rescheduling reminders after application startup.

## 9.2 Preset Reminders

The application will provide:

1. Drink Water
2. Stretch

Each preset reminder must support:

- Enable/disable.
- Configurable interval.
- Custom message.
- Persistent settings.

## 9.3 Custom Reminders

Custom reminders must support:

- Title.
- Message.
- Date.
- Time.
- Recurrence configuration.
- Enabled/disabled status.
- Editing.
- Deletion.

## 9.4 Scheduling Requirements

The scheduler must:

- Support one-time reminders.
- Support recurring reminders.
- Calculate the next scheduled execution.
- Avoid duplicate delivery.
- Handle application restarts.
- Handle missed reminder schedules according to a defined delivery policy.

Reminder scheduling must not depend on the React settings window remaining open.

## 9.5 Notification Manager

The Notification Manager will use Electron's native Notification API.

It must:

- Display reminder titles and messages.
- Support appropriate notification behaviour.
- Check whether notifications are available.
- Handle notification errors.
- Avoid duplicate notifications.

---

# 10. Database Integration

## 10.1 Database Technology

SQLite will be used for local persistence.

The database must operate without requiring:

- A remote database server.
- Internet access.
- User registration.
- Cloud synchronization.

## 10.2 Initial Database Entities

The initial database design will include:

### Settings

Stores application preferences and configuration.

### Preset Reminders

Stores drink-water and stretch reminder settings.

### Custom Reminders

Stores user-created reminder records.

### Reminder Execution Records

Stores the execution status of scheduled reminders where required to prevent duplicate delivery.

The exact tables, columns, relationships and constraints will be documented in Document 05.

## 10.3 Database Requirements

- Persistent local storage.
- Safe database initialization.
- Input validation.
- Parameterized queries.
- Error handling.
- Database backup considerations.
- Safe application shutdown.

---

# 11. IPC Communication

## 11.1 Communication Method

Electron IPC will connect the React renderer with the Electron main process through a controlled preload API.

The application must not expose unrestricted Electron or Node.js objects to the renderer.

## 11.2 Initial IPC Responsibilities

| Communication | Responsibility |
|---|---|
| Cat position | Update character coordinates |
| Cat state | Change behaviour state |
| Follow mode | Activate/deactivate cursor tracking |
| Settings | Read and update preferences |
| Reminders | Create, edit and delete reminders |
| Notifications | Request notification delivery |
| Application | Open settings or exit |

All IPC handlers must validate incoming data.

---

# 12. Security Requirements

Electron security settings must include:

- `contextIsolation: true`
- `nodeIntegration: false`
- `sandbox: true` where compatible with the chosen preload architecture.
- A restricted preload API.
- Validated IPC channels.
- No unrestricted shell execution.
- No unnecessary remote content loading.
- Secure local database access.

The renderer must not directly access the filesystem or database.

---

# 13. Performance Requirements

The application should:

- Remain lightweight while idle.
- Use controlled animation frame updates.
- Avoid excessive timers.
- Avoid unnecessary React re-rendering.
- Limit desktop position updates.
- Clean up event listeners.
- Stop temporary tracking services when no longer needed.
- Avoid memory leaks.
- Handle long-running background sessions.

---

# 14. Application Lifecycle

## 14.1 Startup

When Attack launches:

1. Initialize Electron.
2. Initialize the local database.
3. Load saved settings.
4. Load enabled reminders.
5. Initialize the reminder scheduler.
6. Create the character window.
7. Initialize the animation controller.
8. Start autonomous cat behaviour.

## 14.2 Background Operation

When the settings window closes:

- The main application remains active.
- Attack remains visible.
- Reminder scheduling continues.
- Background services remain available.

## 14.3 Exit

When the user exits:

- Stop temporary timers.
- Stop cursor tracking.
- Save required state.
- Close database connections.
- Destroy application windows.
- Release background resources.

---

# 15. Testing Requirements

The application must be tested across the following areas:

### Character Tests
- All animations load correctly.
- Animation transitions work.
- Character appearance remains consistent.
- Walking boundaries work.

### Interaction Tests
- Single-click displays a message.
- Double-click activates follow mode.
- Follow duration remains within 45–60 seconds.
- Follow mode terminates correctly.

### Reminder Tests
- Drink-water reminder executes.
- Stretch reminder executes.
- Custom reminder executes.
- Recurring reminders reschedule correctly.
- Disabled reminders do not execute.
- Restarting the application does not create duplicate schedules.

### Desktop Tests
- Transparent window displays correctly.
- Settings window opens and closes independently.
- Character does not unnecessarily block other applications.
- Desktop movement works.
- Window climbing is tested separately.

### Reliability Tests
- Database persists.
- Application handles errors.
- Background operation remains stable.
- Startup behaviour works when enabled.

---

# 16. Build and Packaging Requirements

The application will be packaged as a Windows desktop installer.

Recommended packaging technology: electron-builder.

Expected output:

- Windows installer executable.
- Application icon.
- Application metadata.
- Version information.
- Installation configuration.
- Uninstallation support.

The final installer must be tested on a Windows environment.

---

# 17. Technical Limitations and Risks

| Risk | Technical Consideration |
|---|---|
| Window climbing | Requires Windows-specific window enumeration and movement integration. |
| Transparent windows | Requires careful handling of mouse interaction and window focus. |
| Cursor tracking | Must use reliable desktop coordinates. |
| Background scheduling | Must handle restarts and missed reminders. |
| Animation rendering | Must minimize CPU usage. |
| Multi-monitor support | Must account for monitor coordinates and scaling. |
| Windows startup | Must handle startup registration and user preferences. |

Advanced desktop functionality must not compromise the application's core reliability.

---

# 18. Technical Completion Criteria

The technical implementation is accepted when:

1. Electron and React initialize successfully.
2. The transparent character window works.
3. Attack's animations render correctly.
4. Autonomous behaviours operate through a state engine.
5. Desktop movement works.
6. Single-click and double-click interactions work.
7. Cursor-follow mode operates for 45–60 seconds.
8. Preset reminders execute.
9. Custom reminders persist.
10. SQLite integration works.
11. Background operation works.
12. Windows startup can be enabled and disabled.
13. The application can be packaged into a Windows installer.
14. Core application security requirements are satisfied.

Window climbing must be evaluated against its separately defined Windows integration requirements.

---

# 19. Final Technical Definition

Project Attack will be implemented as an Electron-based Windows desktop application using React and JavaScript.

The application will use a secure multi-process architecture, local SQLite storage, sprite-based pixel-art animations and controlled background services.

Its design will prioritize lightweight performance, secure process communication, persistent reminder scheduling and reliable desktop interaction.

**Document Status:** TRD v1.0  
**Related Document:** PRD v1.0  
**Next Document:** Application Flow Document (AFD)