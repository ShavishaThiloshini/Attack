# PROJECT ATTACK
## UI/UX DESIGN BRIEF

**Document Version:** 1.0  
**Related Documents:** PRD v1.0, TRD v1.0, AFD v1.0  
**Platform:** Windows 10/11  
**Application Type:** Desktop Companion  
**Design Style:** Cozy Pixel Art  
**Primary Character:** Attack

---

# 1. Design Overview

## 1.1 Purpose

This document defines the visual identity, user interface structure, interaction design, visual components and user experience requirements for Project Attack.

The design must provide a cozy, playful desktop experience while ensuring that the application remains lightweight, accessible and non-intrusive.

## 1.2 Design Vision

Create a desktop environment where Attack feels like a small virtual pet living on the user's computer.

The character should be the main focus of the experience.

The settings interface should remain simple, functional and visually consistent with the character's pixel-art appearance.

## 1.3 Design Principles

1. Character First: Attack must remain the visual focus.
2. Minimal Interface: Avoid unnecessary dashboards and controls.
3. Cozy Appearance: Use warm colours and friendly visual elements.
4. Consistency: Maintain the same design language across all screens.
5. Non-Intrusive: Avoid distracting the user while working.
6. Simple Navigation: Make settings easy to understand.
7. Pixel-Art Consistency: Avoid mixing unrelated illustration styles.

---

# 2. Official Character Design

## 2.1 Character Identity

**Name:** Attack

Attack is the main character of the application.

The approved character reference artwork must be used as the source of truth for all character-related assets.

## 2.2 Official Appearance

| Attribute | Design |
|---|---|
| Fur | Light caramel brown |
| Pattern | Dark brown tabby stripes |
| Eyes | Dark brown |
| Body | Normal-sized, slim |
| Chest | Cream-coloured accents |
| Paws | Cream-coloured accents |
| Tail | Fluffy with tabby stripes |
| Style | 16-bit pixel art |
| Background | Transparent |

No major visual changes should be introduced when creating additional animation assets.

## 2.3 Character Design Rules

- Maintain consistent body proportions.
- Preserve the approved facial appearance.
- Maintain consistent fur colours.
- Keep stripe placement visually consistent.
- Preserve eye colour.
- Maintain tail proportions.
- Use transparent backgrounds for character sprites.

All animation assets must represent the same character.

---

# 3. Colour Palette

The interface should use a warm, cozy colour palette inspired by Attack's caramel-brown fur.

## 3.1 Primary Colours

| Colour | Hex Code | Usage |
|---|---|---|
| Caramel Brown | #C58A52 | Primary accent |
| Chocolate Brown | #68452F | Primary text and borders |
| Dark Coffee | #38271F | Strong text |
| Cream | #FFF4E5 | Main background |
| Warm Beige | #EAD7BD | Secondary surfaces |
| Soft Tan | #D8B58F | Supporting elements |
| Muted Brown | #96765B | Secondary text |

## 3.2 Status Colours

| Status | Colour | Usage |
|---|---|---|
| Success | #73966A | Saved and enabled |
| Warning | #D9A441 | Important reminders |
| Error | #B95C50 | Validation errors |
| Neutral | #A69A8B | Disabled and secondary states |

The colours should be used consistently across the interface.

---

# 4. Typography

## 4.1 Typography Style

Typography should feel friendly and readable while complementing the pixel-art theme.

Recommended fonts:

- Pixel headings: Press Start 2P
- Main interface text: Nunito
- Secondary text: Nunito

## 4.2 Typography Rules

- Use pixel fonts sparingly.
- Avoid using pixel fonts for long paragraphs.
- Maintain readable font sizes.
- Use clear heading hierarchy.
- Avoid excessively decorative typography.

---

# 5. Application UI Structure

The application will contain two primary interface experiences.

### A. Desktop Character Experience

- Attack's transparent desktop window.
- Autonomous animations.
- Speech bubbles.
- Mouse interactions.
- Context menu.

### B. Settings Experience

- Main settings overview.
- General settings.
- Cat behaviour settings.
- Reminder settings.
- Custom reminder management.
- Startup settings.
- About section.

The settings interface must operate independently of the character window.

---

# 6. Desktop Character Experience

## 6.1 Character Window

The character window must:

- Have a transparent background.
- Be frameless.
- Display Attack without unnecessary UI.
- Remain above ordinary application windows.
- Support desktop positioning.
- Avoid unnecessary keyboard focus.
- Support mouse interactions.

## 6.2 Character Display

Recommended initial display size:

- Character frame: 64 × 64 pixels.
- Display area: Approximately 128 × 128 logical pixels.
- Transparent padding around the sprite where needed.

Final dimensions may be adjusted according to the approved artwork and Windows display scaling.

## 6.3 Character Animations

The following animations must be supported:

| Animation | Visual Behaviour |
|---|---|
| Idle | Breathing and blinking |
| Walking | Walking left and right |
| Sitting | Sitting with tail movement |
| Sleeping | Curled-up sleeping pose |
| Stretching | Full-body stretch |
| Playing | Playful jumping |
| Watching | Looking around |
| Climbing | Climbing movement |
| Following | Running towards cursor |

## 6.4 Desktop Positioning

Attack must be positioned so that he remains visible without obstructing important desktop content.

Movement should feel smooth and natural.

The character should not jump abruptly between positions.

## 6.5 Speech Bubble Design

Speech bubbles must:

- Appear close to Attack.
- Use a cream background.
- Have a subtle chocolate-brown outline.
- Use readable typography.
- Include small pixel-art decorative details.
- Automatically disappear after a short duration.

Speech bubbles must not occupy excessive screen space.

---

# 7. Context Menu Design

## 7.1 Purpose

The context menu provides quick access to important application actions.

## 7.2 Menu Items

The right-click menu must contain:

1. Open Settings
2. Pause / Resume Cat
3. Hide / Show Cat
4. Manage Reminders
5. Exit Application

## 7.3 Visual Requirements

- Compact menu.
- Cream or warm beige background.
- Dark brown text.
- Pixel-art-inspired icons where appropriate.
- Clear hover states.
- Rounded or subtly pixel-styled corners.

The menu must remain easy to read and operate.

---

# 8. Settings Interface

## 8.1 General Layout

The settings interface should use a clean desktop layout.

Recommended structure:

- Sidebar navigation.
- Main content area.
- Application title and version.
- Consistent spacing.
- Clear section headings.

## 8.2 Main Navigation

The sidebar must contain:

1. Overview
2. General Settings
3. Cat Behaviour
4. Reminders
5. Custom Reminders
6. Startup Settings
7. About Attack

## 8.3 Overview Screen

The overview should provide a quick summary of the application's current status.

Required elements:

- Attack character illustration.
- Application running status.
- Cat behaviour status.
- Drink Water reminder status.
- Stretch reminder status.
- Quick access to reminder management.

The overview must not become an unnecessary analytics dashboard.

## 8.4 General Settings

Controls:

- Show or hide Attack.
- Pause or resume autonomous behaviour.
- Configure application preferences.
- Access application exit.

## 8.5 Cat Behaviour Settings

The interface should provide controls for:

- Autonomous behaviour.
- Cat movement pause/resume.
- Character visibility.

The controls must communicate their current states clearly.

## 8.6 Startup Settings

Provide:

- Start with Windows toggle.
- Current startup preference.
- Clear feedback when the preference is changed.

---

# 9. Reminder Interface Design

## 9.1 Reminder Overview

The reminder section should display two preset reminder cards:

### Drink Water

Visual concept:
- Water glass pixel-art icon.
- Reminder title.
- Enabled/disabled status.
- Configured interval.
- Edit action.

### Stretch

Visual concept:
- Stretching character or simple pixel-art icon.
- Reminder title.
- Enabled/disabled status.
- Configured interval.
- Edit action.

No additional preset reminder cards should be introduced.

## 9.2 Preset Reminder Configuration

When a preset reminder is selected, display a configuration panel containing:

- Enable/disable toggle.
- Reminder interval.
- Custom message.
- Save button.

## 9.3 Custom Reminders Screen

The custom reminder screen should contain:

- Custom reminder list.
- Add Reminder button.
- Reminder title.
- Scheduled date and time.
- Recurrence information.
- Enabled/disabled status.
- Edit action.
- Delete action.

## 9.4 Custom Reminder Form

Required fields:

1. Reminder title.
2. Reminder message.
3. Date.
4. Time.
5. Recurrence selection.
6. Enabled/disabled status.

Buttons:

- Save Reminder.
- Cancel.

The form must validate required information before saving.

## 9.5 Empty State

When no custom reminders exist:

- Display a friendly empty-state illustration.
- Explain that no custom reminders have been created.
- Provide an Add Reminder action.

Example:

"Nothing planned yet! Let's add a reminder."

---

# 10. Notification Design

## 10.1 Notification Appearance

Notifications must use native Windows desktop notifications.

The notification should display:

- Reminder title.
- Reminder message.
- Application identity.

## 10.2 Notification Examples

Drink Water:

Title: Time to Drink Water!
Message: Take a little break and have some water.

Stretch:

Title: Stretch Break!
Message: Time to stretch those muscles.

Custom Reminder:

Display the user's saved reminder title and message.

## 10.3 Notification Behaviour

- Avoid unnecessary notification repetition.
- Respect disabled reminders.
- Do not require the settings window to remain open.
- Keep messages concise.
- Use the application name consistently.

---

# 11. Icons and Visual Assets

## 11.1 Icon Style

Icons should be:

- Pixel-art-inspired where practical.
- Simple.
- Consistent in visual weight.
- Easy to recognize.

## 11.2 Required Interface Icons

- Home / Overview
- Settings
- Cat
- Water
- Stretching
- Bell
- Calendar
- Clock
- Edit
- Delete
- Add
- Pause
- Play
- Visibility
- Exit

## 11.3 Asset Organization

Character assets and interface assets must be stored separately.

Suggested categories:

- Character sprites.
- UI icons.
- Speech bubble graphics.
- Application icon.
- Notification assets.
- Decorative elements.

---

# 12. Interaction and Feedback Design

## 12.1 Button States

Buttons must support:

- Default state.
- Hover state.
- Active state.
- Disabled state.

## 12.2 Form Feedback

The interface must provide:

- Required-field validation.
- Invalid-input messages.
- Save confirmation.
- Delete confirmation.
- Error feedback.

## 12.3 Toggle Feedback

Every toggle must clearly communicate whether the feature is enabled or disabled.

## 12.4 Loading States

Use appropriate loading feedback when:

- Settings are being loaded.
- Reminders are being saved.
- Database operations are in progress.

Avoid unnecessary loading animations for simple interactions.

---

# 13. Accessibility and Usability

The application should:

- Use readable text.
- Maintain sufficient colour contrast.
- Provide recognizable controls.
- Support keyboard navigation in settings.
- Include visible focus indicators.
- Avoid relying exclusively on colour to communicate status.
- Use clear validation messages.
- Avoid excessive animations in settings.

The desktop character should not obstruct ordinary mouse and keyboard interactions.

---

# 14. Responsive Layout Requirements

The settings interface should adapt to different desktop window sizes.

Requirements:

- Sidebar must remain usable.
- Content should not overflow horizontally.
- Forms should remain readable.
- Cards should resize appropriately.
- Buttons should remain accessible.

The desktop character must account for Windows display scaling and different monitor resolutions.

---

# 15. Design Consistency Rules

The following rules apply throughout the application:

1. Use the approved Attack character reference.
2. Preserve the caramel-brown fur and dark-brown eyes.
3. Maintain the same pixel-art style.
4. Use the approved warm colour palette.
5. Use consistent typography.
6. Avoid unrelated illustration styles.
7. Keep desktop controls minimal.
8. Maintain clear settings navigation.
9. Use consistent button and form styling.
10. Avoid adding features outside the approved PRD.

---

# 16. UI/UX Acceptance Criteria

The design is accepted when:

1. Attack's visual appearance matches the official character reference.
2. Character animations are visually consistent.
3. The transparent desktop character window is visually clean.
4. Speech bubbles are readable.
5. Context menu actions are easy to access.
6. Settings navigation is clear.
7. Reminder cards are visually distinct.
8. Custom reminder creation is straightforward.
9. Native notification content is readable.
10. The interface uses the approved colour palette.
11. The design works at common Windows desktop sizes.
12. The interface remains simple and non-intrusive.

---

# 17. Final Design Definition

Project Attack will use a cozy pixel-art visual identity based on the approved light-caramel-brown tabby character.

The desktop character experience will remain minimal and animation-focused, while the settings interface will provide structured access to application controls and reminder management.

The design must balance personality, usability and performance without compromising the core desktop companion experience.

**Document Status:** UI/UX Design Brief v1.0  
**Related Documents:** PRD v1.0, TRD v1.0, AFD v1.0  
**Next Document:** Database Schema Document