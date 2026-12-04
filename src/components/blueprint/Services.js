import React from "react"
import styled from "styled-components"

// Numbered service cards. `items` = [{ title, text }]
const Services = ({ id, eyebrow, title, intro, items }) => (
  <Section id={id}>
    <div className="container">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
      <div className="grid">
        {items.map((item, i) => (
          <article key={item.title} className="card">
            <div className="num">{String(i + 1).padStart(2, "0")}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  </Section>
)

const Section = styled.section`
  padding: 88px 0;

  h2 {
    margin-bottom: 16px;
  }

  .intro {
    font-size: 1.0625rem;
    max-width: 640px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 24px;
    margin-top: 40px;
  }

  .card {
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    padding: 28px;
    background: var(--paper);
  }

  .num {
    font-family: var(--mono);
    font-size: 0.8125rem;
    color: var(--orange);
    margin-bottom: 14px;
  }

  h3 {
    margin-bottom: 10px;
  }
`

export default Services
