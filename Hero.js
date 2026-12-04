import React from "react"
import styled from "styled-components"
import StatusPanel from "./StatusPanel"

// Homepage hero. Copy comes in via props.
const Hero = ({ eyebrow, title, lead, primaryCta, secondaryCta }) => (
  <HeroStyles>
    <div className="container inner">
      <div className="copy">
        <p className="chip">
          <span className="dot" aria-hidden="true"></span>
          {eyebrow}
        </p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="actions">
          <a className="btn btn-primary" href={primaryCta.href}>
            {primaryCta.label}
          </a>
          {secondaryCta && (
            <a className="btn btn-outline" href={secondaryCta.href}>
              {secondaryCta.label}
            </a>
          )}
        </div>
      </div>
      <div className="panel">
        <StatusPanel />
      </div>
    </div>
  </HeroStyles>
)

const HeroStyles = styled.section`
  .inner {
    display: flex;
    flex-wrap: wrap;
    gap: 48px;
    align-items: center;
    padding-top: 96px;
    padding-bottom: 88px;
  }

  .copy {
    flex: 1 1 540px;
    min-width: 0;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--mono);
    font-size: 0.8125rem;
    color: var(--accent);
    background: var(--chip-bg);
    border: 1px solid var(--chip-border);
    padding: 7px 12px;
    border-radius: 999px;
    margin-bottom: 24px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }

  h1 {
    margin-bottom: 20px;
  }

  .lead {
    font-size: 1.1875rem;
    max-width: 560px;
    margin-bottom: 32px;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  .panel {
    flex: 1 1 360px;
    min-width: 0;
  }

  @media (max-width: 600px) {
    .inner {
      padding-top: 56px;
      padding-bottom: 64px;
    }
  }
`

export default Hero
