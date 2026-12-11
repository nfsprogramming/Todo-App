# Tickoff

A lightweight, client-side to-do list web application built with plain HTML, CSS, and JavaScript. Tasks are managed from a single in-memory state object and persisted automatically in `window.localStorage`.

## Features

- **Add tasks:** Enter up to 200 characters (whitespace-trimmed, non-empty). Adding a task while viewing `Completed` automatically switches the filter to `All`.
- **Complete & toggle:** Mark tasks done or active using accessible checkboxes with strikethrough styling.
- **Inline editing:** Click **Edit** to modify a task in place; press `Enter` or click **Save** to commit, or press `Escape` or click **Cancel** to discard changes.
- **Delete & bulk clear:** Remove individual tasks with **Delete**, or remove all finished tasks at once with **Clear completed**.
- **Task filtering:** Switch between **All**, **Active**, and **Completed** views (`aria-pressed` state).
- **Live status & empty states:** Displays the count of remaining tasks (`role="status"`) and contextual messages when no tasks exist or match the active filter.
- **Browser persistence:** Automatically saves and loads tasks from `localStorage` under the `tickoff.tasks` key.
- **Accessibility & motion:** Keyboard-focusable controls (`:focus-visible`), semantic landmarks, and `@media (prefers-reduced-motion: reduce)` support.

## Tech Stack

- **Markup:** HTML5 ([`index.html`](index.html))
- **Styling:** CSS3 ([`style.css`](style.css)) with Google Fonts (`Manrope` and `Unbounded`)
- **Logic & State:** Vanilla ES6+ JavaScript ([`app.js`](app.js)) with delegated event listeners and `window.localStorage`

## Prerequisites

- A modern web browser (Chrome, Edge, Firefox, Safari, etc.). No Node.js, package manager, or build step is required.

## Installation & Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/nfsprogramming/Todo-App.git
   cd Todo-App
   ```
2. Open [`index.html`](index.html) directly in your browser, or serve the directory over HTTP:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Project Structure

```text
.
├── .gitignore    # Ignored OS, editor, log, and release files
├── LICENSE       # MIT License
├── README.md     # Project documentation
├── app.js        # State management, localStorage persistence, and DOM rendering
├── index.html    # Application markup and font/style/script links
└── style.css     # Responsive layout, theme colors, and animations
```

## Testing & Build

This is a zero-dependency static web application with no build pipeline or automated test suite. All source files (`index.html`, `style.css`, `app.js`) run directly in the browser.

## Download

Pre-packaged release archives and SHA-256 checksums are available on the [GitHub Releases](https://github.com/nfsprogramming/Todo-App/releases) page.

## Limitations

- **Local-only storage:** Tasks are stored in the current browser's `localStorage` (`tickoff.tasks`); they do not sync across devices or browsers and are lost if site data is cleared.
- **External fonts:** `Manrope` and `Unbounded` are loaded from Google Fonts; offline usage falls back to the browser's default `sans-serif` font.
- **Scope:** Supports flat task lists only (no due dates, categories, or drag-and-drop reordering).

## Contributing

1. Fork the repository and create a feature branch.
2. Make your changes and verify them in a browser.
3. Open a pull request describing what changed and why.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
