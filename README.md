# Blood Donation Camp

A small frontend prototype for discovering blood donation camps and exploring a donor-registration interface.

## The problem

Camp details can be scattered across announcements, making it difficult to compare locations, dates and organisers. This project brings those details into a searchable card layout with a registration modal.

**Current stage:** static demonstration with a working local registration preview. The included camp records are hardcoded examples, not a verified live directory. Registration does not submit to an organiser or save to a backend.

## Implemented interface and intended flow

- A dataset of six sample camps with venue, date, time and organiser information.
- Card rendering and case-insensitive filtering by camp name, location, organiser or pincode.
- A registration modal with name, email and phone inputs.
- Empty-results messaging and a local confirmation interface.

All records are examples. The preview identifies the selected camp, validates named inputs and displays personal text safely. No registration is sent or saved.

## Tech stack

HTML, CSS and vanilla JavaScript. No build tool, backend, database or external package installation is required.

## Run locally

```sh
git clone https://github.com/Uday-deshmukh1/Blood-Donation-Camp.git
cd Blood-Donation-Camp
```

Open `index.html` in a browser. Search for a sample camp and choose **Preview registration** to try the local form.

## Repository guide

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page shell, search input and card container |
| [style.css](style.css) | Layout, cards and modal styles |
| [script.js](script.js) | Sample data, filtering and registration interaction |

## Browser verification

The interface runs without dependencies. To run the development-only browser checks with Node.js 24:

    npm ci
    npx playwright install chromium
    npm test

Tests cover startup, search by pincode, empty results, the selected camp, safe handling of user-entered text, Escape/close behavior, form reset, restored focus and mobile width. GitHub Actions runs these checks on pull requests.

## Interaction behavior

The registration preview uses a native modal dialog with labeled fields and keyboard handling. Closing it clears the form. Confirmation text explicitly states that nothing was submitted. Example contact numbers and dates must not be treated as verified live camp information.

## Engineering focus

The project explores data-driven DOM rendering, filtering and modal forms. The repaired flow connects card buttons to a selected camp, named form fields and a safe local preview. A real registration service remains a separate future feature.

## Next improvements

- Connect registration to a backend with validation and consent handling.
- Replace example records with organiser-maintained camp information.
