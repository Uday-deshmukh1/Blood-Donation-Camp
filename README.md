# Blood Donation Camp

A small frontend prototype for discovering blood donation camps and exploring a donor-registration interface.

## The problem

Camp details can be scattered across announcements, making it difficult to compare locations, dates and organisers. This project brings those details into a searchable card layout with a registration modal.

**Current stage:** static prototype with known JavaScript issues. The included camp records are hardcoded examples, not a verified live directory. Registration does not submit to an organiser or save to a backend.

## Implemented interface and intended flow

- A dataset of six sample camps with venue, date, time and organiser information.
- Card rendering and case-insensitive filtering by camp name, location or organiser.
- A registration modal with name, email and phone inputs.
- Empty-results messaging and a local confirmation interface.

The current startup bug prevents the complete flow from running correctly; see the implementation notes below.

## Tech stack

HTML, CSS and vanilla JavaScript. No build tool, backend, database or external package installation is required.

## Run locally

```sh
git clone https://github.com/Uday-deshmukh1/Blood-Donation-Camp.git
cd Blood-Donation-Camp
```

Open `index.html` in a browser. Use the browser console when inspecting the known issues.

## Repository guide

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page shell, search input and card container |
| [style.css](style.css) | Layout, cards and modal styles |
| [script.js](script.js) | Sample data, filtering and registration interaction |

## Implementation notes

Code review identifies three issues to resolve before demonstrating the registration journey:

1. `modal` is declared with `const` and later reassigned, which stops initialization.
2. Card buttons use inline `onclick="openModal()"`, but `openModal` is scoped inside the DOM-ready callback.
3. The submit handler looks up inputs by name, while the generated inputs have no corresponding `name` attributes.

These are documented findings, not fixes included in this documentation update.

## Engineering focus

The project explores data-driven DOM rendering, filtering and modal forms. Completing it involves making event handlers and form fields agree, then verifying the full journey from search to confirmation.

## Next improvements

- Fix initialization, bind button events directly and name form inputs.
- Add keyboard focus handling and accessible modal controls.
- Connect registration to a backend with validation and consent handling.
- Replace example records with organiser-maintained camp information.
