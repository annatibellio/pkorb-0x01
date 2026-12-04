# PKORB // 0x01

An interactive browser-based forensic puzzle archive.

- Open `index.html` (or the published Pages URL) in a modern browser.
- No Python, server-side runtime, package installation, or external terminal is required.
- The virtual terminal, evidence viewer, cryptographic helpers, and progress save all run client-side.
- Progress is stored in the browser's `localStorage`.
- Use `help` inside the terminal for the available commands.
- Read [`tutorial.html`](tutorial.html) for the command reference, decoding walkthroughs, and a Philip-friendly field manual.

## Browser requirements

Use a modern browser with Web Crypto support. For local testing, serve this folder through a static HTTP server or open the published HTTPS page. The project does not send evidence or answers to a backend.

## Answer format

Flags use the exact, readable spelling and case shown by the evidence. For the hare flag, the canonical spelling is:

`PKORB{NOT_THIS_ONE_HARE}`

Do not replace letters with lookalike digits (`0` for `O`, `1` for `I`, etc.).

## Project files

- `index.html` — terminal interface
- `script.js` — browser terminal, crypto utilities, phase validation
- `data.js` — public evidence and encrypted phase payloads
- `extras.js` / `extras.css` — narrative events, virtual filesystem extensions, memories
- `tutorial.html` — complete browser-side field manual
