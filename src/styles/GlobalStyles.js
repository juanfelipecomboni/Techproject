import { createGlobalStyle } from "styled-components"

// Blueprint theme tokens. Change colors and fonts here, not in components.
const GlobalStyles = createGlobalStyle`
  /* Night Ops theme. Dark is the default; html[data-theme="light"] switches.
     Change colors here, not in components. */
  :root {
    color-scheme: dark;
    --bg: #0D141C;            /* page background */
    --surface: #101922;       /* strips, alternate sections */
    --card: #131D28;          /* cards, panels */
    --line: #1E2A37;          /* section dividers */
    --line-strong: #22303F;   /* card borders */
    --ink: #FFFFFF;           /* headings */
    --body: #A9B6C4;          /* paragraph text */
    --muted: #8FA0B2;         /* labels, footer */
    --accent: #2BC4B0;        /* buttons, links, highlights */
    --accent-hover: #5ED6C6;
    --on-accent: #06221E;     /* text on accent buttons */
    --amber: #F0A13C;         /* status / warning accent */
    --chip-bg: #0F2427;
    --chip-border: #1F4A47;
    --band-bg: #12302D;       /* call-to-action band */
    --band-border: #1F4A47;
    --band-text: #B4D9D3;
    --input-bg: #0D141C;
    --focus-ring: rgba(43, 196, 176, 0.3);
    --logo-filter: invert(1) hue-rotate(180deg); /* black logo -> white */

    --sans: "Inter", system-ui, sans-serif;
    --display: "Space Grotesk", "Inter", system-ui, sans-serif;
    --mono: "JetBrains Mono", ui-monospace, monospace;

    --radius: 12px;
    --container: 1160px;
  }

  html[data-theme="light"] {
    color-scheme: light;
    --bg: #FFFFFF;
    --surface: #F4F7F9;
    --card: #FFFFFF;
    --line: #E2E8EE;
    --line-strong: #CBD5DF;
    --ink: #0D141C;
    --body: #3D4B5A;
    --muted: #5A6878;
    --accent: #0F766E;
    --accent-hover: #115E59;
    --on-accent: #FFFFFF;
    --amber: #B45309;
    --chip-bg: #E6F4F1;
    --chip-border: #B7E0D9;
    --band-bg: #E6F4F1;
    --band-border: #B7E0D9;
    --band-text: #2F5550;
    --input-bg: #FFFFFF;
    --focus-ring: rgba(15, 118, 110, 0.2);
    --logo-filter: none;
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
    background: var(--bg);
    transition: background-color 0.2s, color 0.2s;
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: var(--accent);
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--accent);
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
    color: var(--accent);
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
    border-radius: 8px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;
  }

  .btn-primary {
    background: var(--accent);
    color: var(--on-accent);
    &:hover { background: var(--accent-hover); color: var(--on-accent); }
  }

  .btn-outline {
    background: transparent;
    color: var(--ink);
    border-color: var(--line-strong);
    &:hover { border-color: var(--accent); color: var(--ink); }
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
