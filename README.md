# Calculator

A lightweight scientific calculator built with plain HTML, CSS, and JavaScript.

The project keeps the calculator logic intentionally simple and framework-free while providing a responsive, mobile-first interface that also feels polished on tablet and desktop. The UI is optimized as a dark-only calculator experience and preserves the existing scientific feature set.

## Features

- Basic arithmetic operations
- Scientific functions:
  - powers (`x^y`, `x²`, `x³`)
  - square root
  - reciprocal (`1/x`)
  - percent
  - trigonometric functions (`sin`, `cos`, `tan`)
  - natural logarithm (`log`)
  - parentheses
  - constant `pi`
- Keyboard support
- Responsive mobile-first layout
- Dark-only visual design
- No build step and no external dependencies

## Project Structure

- `index.html`
  Main calculator markup and button layout.
- `style.css`
  Responsive layout, dark theme styling, keypad design, and interaction states.
- `script.js`
  Calculator behavior, keyboard handling, display updates, and scientific functions.

## Usage

Open `index.html` directly in a browser.

You can also serve the project locally with a small static server, for example:

```bash
php -S localhost:8000
```

Then open:

```text
http://localhost:8000
```

## Keyboard Shortcuts

- `0-9` for numbers
- `+`, `-`, `*`, `/` for operators
- `(` and `)` for parentheses
- `.` or `,` for decimal input
- `Enter` or `=` to calculate
- `Backspace` to remove the last character
- `Esc` or `C` to clear

## Technical Notes

- The calculator uses native browser JavaScript and evaluates entered expressions with `eval()`.
- Scientific helper buttons directly apply functions to the current display value.
- The UI is touch-optimized and includes safeguards against accidental mobile zoom behavior during rapid taps.

## Accessibility

- Semantic button-based keypad
- Visible focus states
- Live-updating display area via ARIA
- Responsive sizing for touch and pointer input

## License

This project is licensed under the GNU General Public License v3.0.

See [`LICENSE`](/Users/frank/Codex/calculator/LICENSE) for the full license text.
