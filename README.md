# Race Timer Web App

This project is a lightweight, accessible race timing web application designed for use by volunteers during sporting events. It allows users to start a race, record bib numbers as participants finish, manage and upload results, and operate fully offline when necessary. The application design was influenced by Parkrun Virtual Volunteer app and prioritises clarity, simplicity, and offline reliability.

---

## Key Features

- Start, stop, and reset race functions
- Live race timer displayed in HH:MM:SS format
- Record finisher times using bib numbers
- Undo last recorded entry with confirmation prompt
- Persistent storage using LocalStorage
- Automatic stopping of the race after 24 hours, as specified in the coursework
- Warning prompts before all destructive actions (e.g. stopping or resetting a race)
- Offline support and sync indicator for pending uploads
- Upload results when online, with automatic retry count tracking
- Dedicated view results page showing only the most recent race
- Large, glove-friendly buttons and clear layout for older users
- Mobile-responsive interface suitable for use on phones or tablets

---

## How to Use

1. Download or clone the project repository.
2. Open `index.html` in a browser.
3. Click 'Start Race' to begin timing.
4. When a participant finishes, click 'Record Finish' and enter their bib number.
5. Click 'Stop Race' to end the session.
6. Upload results when internet access is available.
7. Use the 'Undo' button to remove the last recorded entry if needed.

---

## Technologies Used

- HTML5 and CSS3
- Vanilla JavaScript
- LocalStorage API for persistence
- Node.js and Express (server-side upload endpoint)

---

## Reflections on Development Tools

Modern development tools and resources were used throughout the project to accelerate iteration and improve code quality. A strong emphasis was placed on:

- Careful alignment with the coursework brief
- Ensuring all features function correctly in offline and online environments
- Avoiding overreliance on automated code suggestions by verifying and improving each logic block manually
- Prioritising accessibility, maintainability, and performance throughout the implementation

---

## Coursework Specification Alignment

| Coursework Requirement                    | Status      | Explanation |
|-------------------------------------------|-------------|-------------|
| Offline race timing                       | Implemented | Uses browser storage to preserve race state |
| Offline results upload capability         | Implemented | Tracks uploads and handles retries |
| Sync badge or visual indicator            | Implemented | Badge displays pending upload count |
| Accessibility and mobile support          | Implemented | Large buttons, responsive design |
| View results page                         | Implemented | Filters out old race data |
| Undo last bib entry                       | Implemented | Stack-based undo with confirmation |
| Race duration capped at 24 hours          | Implemented | Automatically stops race on expiry |
| Start/reset warnings                      | Implemented | Confirms before erasing current session |
| Maintainability and user feedback         | Prioritised | Structured logic, clear alerts, separation of concerns |

---

## Author

This web application was developed for the **M30237 – Web Programming (FHEQ 5)** module at the University of Portsmouth. Submission for the 2025 referral/deferral assessment. Designed and implemented independently with attention to real-world usability and the standards of a production-grade digital timing solution.

---

## Conclusion

The Race Timer Web App meets or exceeds all core requirements of the coursework brief. It is designed to perform reliably under pressure, whether offline or online, and includes thoughtful usability and error-prevention features. The structure and implementation prioritise maintainability and future extensibility while remaining simple and robust for real-world volunteer use.

