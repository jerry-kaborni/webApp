# Calculator App

A simple, responsive calculator built with HTML, CSS, and JavaScript.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division
- `AC` button to clear all input
- `DEL` button to remove the last character
- Real-time display updates while typing
- Input validation to prevent invalid expressions:
  - Replaces repeated operators (prevents duplicates like `++`)
  - Prevents multiple decimal points in the same number
- Responsive layout for desktop and mobile
- Simple, clean UI

## Tech Stack

- HTML - Structure
- CSS - Styling
- JavaScript - Logic

## Project Structure

```text
calculator-app/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## How to Run

1. Open `index.html` in your browser.
2. Use the on-screen buttons to calculate.

## Notes

- Division by zero is handled and shown as `Error`.
- The calculator evaluates only button-generated input.
