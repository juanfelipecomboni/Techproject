import { createGlobalStyle } from "styled-components"

// Blueprint theme tokens. Change colors and fonts here, not in components.
const GlobalStyles = createGlobalStyle`
  :root {
    --ink: #0B1F3A;          /* headings, dark sections */
    --body: #3A4A60;         /* paragraph text */
    --muted: #5A6B82;        /* labels, footer */
    --line: #DCE2EA;         /* section dividers */
    --line-strong: #C9D2DE;  /* card borders */
    --paper: #FFFFFF;
    --paper-alt: #F6F8FB;
    --grid: #E3E8F0;         /* blueprint grid lines */
    --blue: #1F5FD6;         /* primary actions, links */
    --blue-dark: #174BAD;
    --orange: #C2410C;       /* accent, AA-safe on white */
    --on-dark: #B9C6D8;      /* body text on navy */

    --sans: "IBM Plex Sans", system-ui, sans-serif;
    --mono: "IBM Plex Mono", ui-monospace, monospace;

    --radius: 6px;
    --container: 1160px;
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 80px; /* keep anchors clear of the sticky header */
  }

  body {
    margin: 0;
    font-family: var(--sans);
    color: var(--ink);
    background: var(--paper);
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: var(--blue);
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }

  .container {
    max-width: var(--container);
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
  }

  .eyebrow {
    font-family: var(--mono);
    font-size: 0.8125rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--blue);
    margin: 0 0 12px;
  }

  .btn {
    display: inline-block;
    font-family: var(--sans);
    font-size: 1rem;
    font-weight: 600;
    line-height: 1;
    text-decoration: none;
    padding: 15px 24px;
    border-radius: 4px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;
  }

  .btn-primary {
    background: var(--blue);
    color: #fff;
    &:hover { background: var(--blue-dark); color: #fff; }
  }

  .btn-outline {
    background: var(--paper);
    color: var(--ink);
    border-color: var(--ink);
    &:hover { background: var(--ink); color: #fff; }
  }

  .btn-accent {
    background: var(--orange);
    color: #fff;
    &:hover { background: #9A3412; color: #fff; }
  }

  .sr-only {
    border: 0 !important;
    clip: rect(1px, 1px, 1px, 1px) !important;
    clip-path: inset(50%) !important;
    height: 1px !important;
    margin: -1px !important;
    overflow: hidden !important;
    padding: 0 !important;
    position: absolute !important;
    width: 1px !important;
    white-space: nowrap !important;
  }
`
export default GlobalStyles
