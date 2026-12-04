import React from "react"
import styled from "styled-components"

// About section: text on the left, a short spec list on the right.
const About = ({ id, eyebrow, title, children, facts }) => (
  <Section id={id}>
    <div className="container inner">
      <div className="text">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
      <dl className="facts">
        {facts.map(f => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
)

const Section = styled.section`
  padding: 88px 0;
  background: var(--paper-alt);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);

  .inner {
    display: flex;
    flex-wrap: wrap;
    gap: 48px;
  }

  .text {
    flex: 1 1 520px;
    min-width: 0;

    h2 {
      margin-bottom: 20px;
    }

    p + p {
      margin-top: 16px;
    }

    p {
      font-size: 1.0625rem;
    }
  }

  .facts {
    flex: 1 1 320px;
    min-width: 0;
    margin: 0;
    background: var(--paper);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    padding: 8px 24px;
    align-self: flex-start;

    > div {
      padding: 16px 0;
      border-bottom: 1px solid var(--line);
      &:last-child { border-bottom: 0; }
    }

    dt {
      font-family: var(--mono);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      margin-bottom: 4px;
    }

    dd {
      margin: 0;
      font-weight: 500;
      color: var(--ink);
    }
  }
`

export default About
