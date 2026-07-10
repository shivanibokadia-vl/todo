# AGENTS.md

## Project overview

Vanilla HTML/CSS/JS to-do list app. No build system, no package manager, no framework, no TypeScript.

Entry point: `index.html` — open directly in a browser. No server required.

## Running the app

```sh
# Option 1: open index.html directly in a browser (no server needed)

# Option 2: simple local server
python3 -m http.server 8080
```

## No toolchain commands

There is no `build`, `test`, `lint`, `format`, or `typecheck` step. Do not add or assume one exists.

## Architecture

- All app logic is in `resources/js/main.js` (~122 lines, ES5 `var`, no modules).
- Styles in `resources/css/style.css`; `reset.min.css` is a vendored third-party file — do not modify it.
- State is stored in `localStorage` under key `todoList` as `{ todo: [], completed: [] }`.
- SVG icons are inline strings in `main.js` (`removeSVG`, `completeSVG`), injected via `innerHTML`.

## Code style

Enforced only by `.editorconfig`:
- Spaces for indentation (2 spaces default, 4 for `.html`)
- LF line endings
- UTF-8, trim trailing whitespace, insert final newline

The existing JS uses `var` (ES5 era). Match that style rather than converting to `let`/`const` unless explicitly asked.

## No CI, no tests

There are no automated tests and no CI pipeline. Verification means opening `index.html` in a browser.
