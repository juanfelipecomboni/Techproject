import React from "react"
import styled from "styled-components"

// Service cards. `items` = [{ title, text, icon }], icon is a key of `icons`.
const icons = {
  network: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="3" width="6" height="6" rx="1" />
      <rect x="9" y="15" width="6" height="6" rx="1" />
      <path d="M6 9v3h12V9M12 12v3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  identity: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" />
    </>
  ),
}

const Services = ({ id, eyebrow, title, intro, items }) => (
  <Section id={id}>
    <div className="container">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
      <div className="grid">
        {items.map(item => (
          <article key={item.title} className="card">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              {icons[item.icon]}
            </svg>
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
    gap: 20px;
    margin-top: 40px;
  }

  .card {
    background: var(--card);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    padding: 28px;
  }

  svg {
    color: var(--accent);
  }

  h3 {
    margin: 16px 0 10px;
  }
`

export default Services
