# PROJECT ATTACK
## Product Requirements Document (PRD)

**Document Version:** 1.0  
**Project Type:** Personal Desktop Application  
**Platform:** Windows 10/11  
**Development Approach:** Solo Development  
**Target Development Duration:** 10 Days (MVP)  
**Frontend:** React  
**Desktop Framework:** Electron  
**Programming Language:** JavaScript  
**Database:** SQLite  

---

# 1. Project Overview

## 1.1 Project Description

Project Attack is a Windows desktop companion application featuring an animated, pixel-art brown cat named Attack.

The application provides an interactive virtual cat that lives on the user's desktop, moves independently, climbs across application windows, sits, sleeps, stretches and plays.

Attack is designed to behave like a small virtual pet while providing a minimal reminder system that encourages users to drink water and stretch regularly.

The application operates in the background without requiring a permanent traditional application window.

## 1.2 Project Vision

To create a lightweight, interactive desktop companion that makes everyday computer usage more enjoyable through a friendly virtual cat and simple wellness reminders.

## 1.3 Main Objectives

- Develop an animated desktop cat that behaves independently.
- Create a consistent brown pixel-art character.
- Enable the cat to move around the Windows desktop.
- Support interactive behaviours through mouse actions.
- Provide cursor-following functionality.
- Implement drink-water and stretching reminders.
- Allow users to create custom reminders.
- Store application settings and reminders locally.
- Provide a lightweight background desktop experience.

---

# 2. Character Profile

## 2.1 Character Identity

**Character Name:** Attack

Attack is the central character of the application. The character name is retained in memory of the owner's passed-away cat.

## 2.2 Official Character Appearance

| Attribute | Specification |
|---|---|
| Fur | Light caramel brown |
| Pattern | Dark brown tabby stripes |
| Eyes | Dark brown |
| Body | Normal-sized, slim cat |
| Chest | Cream-coloured accents |
| Paws | Cream-coloured accents |
| Tail | Fluffy, striped tail |
| Art Style | 16-bit pixel art |
| Background | Transparent |

The approved character reference artwork is the visual source of truth for all future character assets.

## 2.3 Character Personality

Attack should feel:

- Independent
- Curious
- Playful
- Calm
- Friendly
- Occasionally sleepy

The cat should not continuously demand attention or interrupt the user's work.

---

# 3. Target Users

## 3.1 Primary User

Windows desktop users who enjoy virtual pets and want a small interactive companion while working or using their computers.

## 3.2 User Needs

Users should be able to:

- See a virtual cat on their desktop.
- Observe autonomous cat activities.
- Interact with the cat.
- Activate cursor-following mode.
- Receive simple wellness reminders.
- Create personal reminders.
- Control the cat's behaviour through settings.

---

# 4. Functional Requirements

## FR-01: Desktop Character Display

The application must:

1. Display Attack using a transparent desktop window.
2. Support a frameless character window.
3. Keep the character visible above ordinary application windows.
4. Avoid displaying unnecessary window borders.
5. Support character positioning on the desktop.
6. Allow the character to be repositioned.
7. Avoid unnecessarily stealing keyboard focus.

## FR-02: Autonomous Cat Behaviour

Attack must independently perform the following behaviours.

| Behaviour | Description |
|---|---|
| Walking | Move around the desktop. |
| Climbing | Climb across application windows where technically supported. |
| Sitting | Occasionally sit in a location. |
| Sleeping | Curl up and take a nap. |
| Stretching | Stretch after sleeping or resting. |
| Playing | Occasionally jump or play. |
| Watching | Look around curiously. |
| Idle | Remain quietly in one location. |

The behaviour engine must:

- Select activities based on the current state.
- Avoid continuously repeating the same activity.
- Support random idle durations.
- Prevent conflicting animations.
- Return to autonomous behaviour after temporary interactions.

## FR-03: Single-Click Interaction

When the user single-clicks Attack:

1. Display a small speech bubble or message popup.
2. Select a message from a predefined collection.
3. Display the message temporarily.
4. Automatically close the popup after a suitable duration.
5. Return to the previous cat behaviour.

Example messages:

- "Meow! What are you doing?"
- "Hey! Look at me!"
- "I'm just chilling here."
- "Don't forget to smile!"
- "A little break would be nice."

Messages must remain friendly and non-intrusive.

## FR-04: Double-Click Interaction

When the user double-clicks Attack:

1. Activate cursor-follow mode.
2. Temporarily change the cat animation to running or following.
3. Track the desktop cursor position.
4. Move Attack towards the cursor.
5. Continue following for a randomly selected duration between 45 and 60 seconds.
6. Automatically deactivate follow mode.
7. Return Attack to autonomous behaviour.

Additional requirements:

- Single-click messages must not trigger accidentally during double-click interactions.
- The duration must be selected for each activation.
- Cursor tracking must work across the supported desktop area.
- Follow mode must not interfere unnecessarily with keyboard usage.

## FR-05: Reminder System

The reminder system must support two preset reminder categories and custom reminders.

### A. Drink Water Reminder

Purpose: Encourage the user to drink water regularly.

Requirements:

- Enable or disable the reminder.
- Configure the reminder interval.
- Display a desktop notification.
- Provide a customizable reminder message.
- Allow the reminder schedule to be saved locally.

### B. Stretch Reminder

Purpose: Encourage the user to take short stretching breaks.

Requirements:

- Enable or disable the reminder.
- Configure the reminder interval.
- Display a desktop notification.
- Provide a customizable reminder message.
- Allow the reminder schedule to be saved locally.

### C. Custom Reminders

Users must be able to:

- Create custom reminders.
- Enter a reminder title.
- Enter a reminder message.
- Select a date and time.
- Configure recurring schedules where applicable.
- Edit existing reminders.
- Delete reminders.
- Enable or disable individual reminders.

Custom reminders must be stored in the local database.

No additional preset reminder categories are included in the MVP.

## FR-06: Desktop Notifications

The application must:

- Use native Electron desktop notifications.
- Display the appropriate reminder title and message.
- Support notification delivery while the character is idle or sleeping.
- Respect enabled and disabled reminder settings.
- Avoid duplicate notifications.
- Handle missed or delayed reminder schedules safely.

## FR-07: Application Settings

The application must provide a settings interface containing:

- General application settings.
- Cat visibility controls.
- Pause and resume controls.
- Reminder settings.
- Custom reminder management.
- Windows startup preference.
- Application exit option.

Settings must persist after restarting the application.

## FR-08: Background Operation

The application must:

- Continue running when the settings window is closed.
- Keep the cat visible while the application is active.
- Continue reminder scheduling in the background.
- Support optional startup with Windows.
- Provide a proper application exit option.

Closing the settings interface must not terminate the background application.

## FR-09: Desktop Context Menu

A right-click interaction should provide a small context menu with relevant actions:

- Open Settings
- Pause/Resume Cat
- Hide/Show Cat
- Manage Reminders
- Exit Application

---

# 5. Non-Functional Requirements

## NFR-01: Performance

- The application should use minimal CPU resources while idle.
- Animations should run smoothly.
- Background processing should avoid unnecessary resource consumption.
- The application should avoid memory leaks.
- Reminder scheduling should not create excessive background processes.

## NFR-02: Usability

- The application should be easy to understand.
- Settings should be simple and clearly organized.
- Interactions should feel natural.
- Notifications should be readable and non-intrusive.

## NFR-03: Reliability

- Settings and reminders must persist after restarting the application.
- The application should handle invalid reminder data.
- Unexpected errors should not permanently disable the cat.
- Application shutdown should be handled safely.

## NFR-04: Privacy and Security

- Reminder data must be stored locally.
- No account registration should be required.
- No cloud database is required.
- Renderer processes must not receive unrestricted Node.js access.
- Electron preload and IPC communication must follow secure practices.
- Context isolation must be enabled.

## NFR-05: Compatibility

- Target Windows 10 and Windows 11.
- Support common desktop resolutions.
- Handle display scaling appropriately.
- Support multiple monitors where practical.

---

# 6. User Interface Requirements

## 6.1 Main Desktop Experience

The main application experience should focus on Attack.

Requirements:

- Transparent background.
- Frameless character display.
- Pixel-art character animations.
- No permanent dashboard on the desktop.
- Small message popups.
- Optional settings interface.

## 6.2 Settings Interface

The settings interface should include:

1. General Settings
2. Cat Behaviour
3. Reminder Management
4. Custom Reminders
5. Startup Settings
6. About Application

The settings interface should follow the same friendly pixel-art-inspired visual identity.

---

# 7. Technical Requirements

## 7.1 Technology Stack

| Technology | Responsibility |
|---|---|
| Electron | Desktop application framework |
| React | Settings and interface |
| JavaScript | Application logic |
| CSS | Interface and animation styling |
| Sprite Sheets | Character animations |
| SQLite | Local database |
| Electron IPC | Main and renderer communication |
| Electron Notifications | Desktop reminders |
| Windows APIs | Advanced desktop integration |

## 7.2 Main Application Modules

- Cat Behaviour Engine
- Animation Controller
- Desktop Window Controller
- Cursor Tracking Controller
- Interaction Manager
- Reminder Scheduler
- Notification Manager
- Database Manager
- Settings Manager

## 7.3 Database Requirements

The local SQLite database should support:

- Application settings.
- Preset reminder configuration.
- Custom reminder records.
- Reminder schedules.
- Reminder enabled/disabled status.

Detailed database tables and relationships will be defined in Document 05.

## 7.4 Character Asset Requirements

Character assets should include:

- Idle animations.
- Walking animations.
- Sitting animations.
- Sleeping animations.
- Stretching animations.
- Playing animations.
- Climbing animations.
- Cursor-follow animations.

Assets must use transparent PNG files or compatible sprite-sheet formats.

All animations must maintain Attack's approved character appearance.

---

# 8. Scope Definition

## 8.1 Included in MVP

- Brown pixel-art desktop cat.
- Autonomous movement.
- Idle, sitting, sleeping and stretching.
- Playing and jumping.
- Desktop roaming.
- Window climbing implementation where feasible.
- Single-click message popup.
- Double-click cursor-follow mode.
- Random follow duration between 45 and 60 seconds.
- Drink-water reminders.
- Stretch reminders.
- Custom reminders.
- SQLite storage.
- Transparent desktop window.
- Background operation.
- Optional Windows startup.
- Basic settings interface.
- Windows installer.

## 8.2 Excluded from MVP

The following features are not required:

- User accounts and authentication.
- Cloud synchronization.
- Online database.
- Mobile application.
- Multiple pet characters.
- Advanced AI conversations.
- Voice interaction.
- Calendar integration.
- Task management.
- Weather information.
- Social features.
- Multiplayer interactions.
- Additional preset reminder categories.

These may be considered for future versions.

---

# 9. Development Timeline

## Target: 10 Days

| Day | Deliverable |
|---|---|
| Day 01 | Documentation and project foundation |
| Day 02 | Electron and React setup |
| Day 03 | Character assets and basic animations |
| Day 04 | Autonomous cat behaviour |
| Day 05 | Desktop movement and window interactions |
| Day 06 | Single-click and double-click interactions |
| Day 07 | Preset reminders |
| Day 08 | Custom reminders and settings |
| Day 09 | Integration and testing |
| Day 10 | Packaging, installer and release |

The 10-day target is an MVP goal. Advanced Windows window climbing may require additional development if native desktop integration proves more complex than expected.

---

# 10. Acceptance Criteria

The MVP will be considered complete when:

1. Attack appears on the Windows desktop.
2. The character displays the approved caramel-brown tabby design.
3. Attack can walk around the desktop.
4. Attack can sit, sleep, stretch and play.
5. Autonomous behaviours operate correctly.
6. Single-click displays a message.
7. Double-click activates cursor-follow mode.
8. Follow mode ends automatically after 45–60 seconds.
9. Drink-water reminders work.
10. Stretch reminders work.
11. Users can create, edit and delete custom reminders.
12. Reminder data persists after restarting.
13. The application runs in the background.
14. Settings can be accessed without permanently displaying a dashboard.
15. The application can be installed and launched on Windows.

Advanced window climbing must be separately verified against the supported Windows environment.

---

# 11. Risks and Considerations

| Risk | Mitigation |
|---|---|
| Window climbing complexity | Research Windows desktop APIs early and build a fallback movement mode. |
| Animation inconsistencies | Use a fixed character reference and consistent sprite dimensions. |
| High CPU usage | Pause or reduce animation updates when idle. |
| Cursor tracking issues | Use controlled position updates and movement boundaries. |
| Notification duplication | Maintain reliable reminder scheduling and execution records. |
| Windows startup issues | Test startup registration and application shutdown. |
| 10-day deadline | Prioritize core MVP functionality and defer optional enhancements. |

---

# 12. Future Enhancements

Potential future versions may introduce:

- More animations.
- Additional pixel-art expressions.
- Customizable character accessories.
- Additional message collections.
- More desktop interaction options.
- Additional character themes.
- Enhanced movement behaviours.

These features must not delay the initial release.

---

# 13. Final Project Definition

Project Attack is a lightweight Windows desktop companion featuring an autonomous caramel-brown pixel-art cat.

The application combines virtual pet interactions with a minimal wellness reminder system.

Its primary purpose is to provide an enjoyable desktop companion that behaves naturally without interfering with everyday computer usage.

**Project Status:** Requirements Defined  
**Document Status:** PRD v1.0  
**Next Document:** Technical Requirements Document (TRD)