# AGENTS.md

## Project

Vanilla JS to-do app (no framework, no build step, no dependencies).
Accompanies a beginner YouTube tutorial — keep code in pre-ES6 style (`var`, no arrow functions, no classes, no modules).

## Running the app

Open `index.html` directly in a browser. No server, install, or build step required.

## No tooling

- No package manager, lockfile, or `node_modules`
- No test framework — there are no tests
- No linter, formatter, or type checker
- No CI/CD or pre-commit hooks

## File layout

```
index.html          single entry point
resources/
  css/
    reset.min.css   vendored, pre-minified — do not edit
    style.css       application styles
  js/
    main.js         all application logic
```

## Conventions (from `.editorconfig`)

- Indent: 2 spaces everywhere; **4 spaces for `.html` files**
- Line endings: LF
- UTF-8, trailing whitespace trimmed, final newline required

## Architecture notes

- State: single `data` object `{ todo: [], completed: [] }` in `localStorage` (key: `todoList`)
- `renderTodoList()` runs on page load and rehydrates from `localStorage`
- `dataObjectUpdated()` serializes state to `localStorage` after every mutation
- `reset.min.css` is a vendored reset — regenerating or reformatting it would break the file
