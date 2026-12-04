import React from "react"
import styled from "styled-components"

const CtaBand = ({ title, text, cta }) => (
  <Band>
    <div className="container">
      <div className="box">
        <div className="copy">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className="btn btn-primary" href={cta.href}>
          {cta.label}
        </a>
      </div>
    </div>
  </Band>
)

const Band = styled.section`
  padding: 72px 0 0;

  .box {
    background: var(--band-bg);
    border: 1px solid var(--band-border);
    border-radius: 16px;
    padding: 48px;
    display: flex;
    flex-wrap: wrap;
    gap: 28px;
    align-items: center;
    justify-content: space-between;
  }

  .copy {
    flex: 1 1 480px;
    min-width: 0;
  }

  h2 {
    margin-bottom: 10px;
  }

  p {
    color: var(--band-text);
    font-size: 1.125rem;
  }

  @media (max-width: 600px) {
    .box {
      padding: 32px 24px;
    }
  }
`

export default CtaBand
