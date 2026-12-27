# Deep Cortex landing page

[![CI](https://github.com/mohsen-bernaoui/Landing_Page/actions/workflows/ci.yml/badge.svg)](https://github.com/mohsen-bernaoui/Landing_Page/actions/workflows/ci.yml)

**[Open the page](https://mohsen-bernaoui.github.io/Landing_Page/)**

The product page for [Deep Cortex](https://github.com/mohsen-bernaoui/deep-cortex-esg), an ESG reporting
platform. Plain HTML, CSS and a little JavaScript: no framework and no build step.

![The top of the page](docs/page.png)

## What is on it

- A filter you can move: choose the lowest R² you accept and see which of the 55 forecasting models pass.
- Real numbers. [`data.js`](data.js) is generated from the model reports in the platform's repository with
  [`tools/build-data.cjs`](tools/build-data.cjs), so nothing on the page is typed by hand.
- Screenshots of the four roles. The companies and people in them are made up.
- One column on a phone, keyboard friendly, and motion is switched off for those who ask for that.

## Run it

```bash
npx serve .        # or open index.html
```

## Credits

Typeface: Instrument Sans, under the [SIL Open Font Licence](fonts/OFL.txt).

This repository began as a first HTML and CSS layout exercise.
