import React from "react"
import styled from "styled-components"

const VendorStrip = ({ label = "Works with", vendors }) => (
  <Strip aria-label={label}>
    <div className="container row">
      <span className="label">{label}</span>
      {vendors.map(v => (
        <span key={v}>{v}</span>
      ))}
    </div>
  </Strip>
)

const Strip = styled.section`
  background: var(--surface);
  border-bottom: 1px solid var(--line);

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 36px;
    align-items: center;
    justify-content: space-between;
    padding-top: 26px;
    padding-bottom: 26px;
    font-family: var(--mono);
    font-size: 0.875rem;
    color: var(--muted);
  }

  @media (max-width: 700px) {
    .row {
      justify-content: flex-start;
      gap: 10px 24px;
    }
  }

  .label {
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
`

export default VendorStrip
