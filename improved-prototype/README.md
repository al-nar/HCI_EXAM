# UniCare improved prototype

This is a separate working copy of the UniCare prototype. The original files in the parent folder are unchanged. The original already contains the usability problems below; no failures were added artificially.

| Original prototype issue | Improved copy |
| --- | --- |
| Appointment confirmation appears on ordinary visits and reloads. | Show confirmation only after booking; clear it when leaving the appointments screen. |
| New bookings start with 10:30 selected and can be reviewed without choosing a time. | Start without a selected slot; enable review only after an explicit selection. Rescheduling retains the existing appointment time. |
| Student flow changes screens without moving keyboard focus. | Focus the new screen heading after each transition. |
| Check-in dialog has no Escape close or keyboard focus trap. | Trap Tab navigation, close on Escape, and restore focus to the opener. |
| Exception resolution preselects an action and allows applying it without an explicit choice. | Start with a neutral placeholder and disable Apply until a resolution is selected. |
| Manager reporting-period controls disappear on narrow screens. | Keep the reporting-period selector visible and usable on mobile. |
| Weekday labels and relative reporting-period names can be misleading. | Correct the 10 December 2026 weekday and label sample reporting periods with exact dates. |
| Student booking had no date selection; student/staff demo dates could look operational. | Add a bounded, labelled date input; show a sample-data label; keep the chosen date through review and confirmation. |

To compare, open the parent prototype first and repeat the same task in this folder. The parent version reproduces the initial selection, persistent confirmation, missing screen focus, preselected exception resolution, hidden mobile period selector, and keyboard-dialog issues. This copy uses separate browser storage keys so testing it does not overwrite the original demo data.

Open `index.html` through a local web server to try the role experiences.

## Day 7 evidence

Six static comparison screenshots are in the sibling `../day7-screenshots/` folder:

- `student-before-new-booking.png` and `student-after-new-booking.png`
- `staff-before-double-booking.png` and `staff-after-double-booking.png`
- `manager-before-mobile.png` and `manager-after-mobile.png`

These are prototype screenshots, not participant-retest evidence. The candidate reports a personal self-check on 2026-12-05 in which the fixes already present worked. The date selector and sample-data labels were added afterwards and passed a local browser check; no participant retest has been conducted.
