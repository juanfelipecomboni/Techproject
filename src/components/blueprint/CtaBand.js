import React from "react"
import styled from "styled-components"

const CtaBand = ({ title, text, cta }) => (
  <Band>
    <div className="container inner">
      <div className="copy">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <a className="btn btn-accent" href={cta.href}>
        {cta.label}
      </a>
    </div>
  </Band>
)

const Band = styled.section`
  background: var(--ink);

  .inner {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    align-items: center;
    justify-content: space-between;
    padding-top: 72px;
    padding-bottom: 72px;
  }

  .copy {
    flex: 1 1 520px;
    min-width: 0;
  }

  h2 {
    color: #fff;
    margin-bottom: 10px;
  }

  p {
    color: var(--on-dark);
    font-size: 1.125rem;
  }
`

export default CtaBand
