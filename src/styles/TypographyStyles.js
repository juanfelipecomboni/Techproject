import { createGlobalStyle } from "styled-components"
import "@fontsource/inter/400.css"
import "@fontsource/inter/500.css"
import "@fontsource/inter/600.css"
import "@fontsource/space-grotesk/500.css"
import "@fontsource/space-grotesk/700.css"
import "@fontsource/jetbrains-mono/400.css"
import "@fontsource/jetbrains-mono/500.css"

const TypographyStyles = createGlobalStyle`
  h1, h2, h3, h4 {
    font-family: var(--display);
    color: var(--ink);
    font-weight: 700;
    margin: 0;
  }

  h1 {
    font-size: clamp(2.25rem, 5vw, 3.375rem);
    line-height: 1.08;
    letter-spacing: -0.03em;
  }

  h2 {
    font-size: clamp(1.75rem, 3.2vw, 2.25rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
  }

  h3 {
    font-size: 1.3125rem;
    line-height: 1.3;
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    color: var(--body);
    margin: 0;
  }
`
export default TypographyStyles
