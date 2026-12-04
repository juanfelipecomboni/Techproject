import React from "react"
import styled from "styled-components"
import Topology from "./Topology"

// Homepage hero on a blueprint grid. Copy comes in via props.
const Hero = ({ eyebrow, title, lead, primaryCta, secondaryCta }) => (
  <HeroStyles>
    <div className="container inner">
      <div className="copy">
        <p className="eyebrow">{eyebrow}</p>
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
      <div className="diagram">
        <Topology />
      </div>
    </div>
  </HeroStyles>
)

const HeroStyles = styled.section`
  border-bottom: 1px solid var(--line);
  background-color: var(--paper);
  background-image: linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 32px 32px;

  .inner {
    display: flex;
    flex-wrap: wrap;
    gap: 48px;
    align-items: center;
    padding-top: 88px;
    padding-bottom: 96px;
  }

  .copy {
    flex: 1 1 520px;
    min-width: 0;
  }

  .eyebrow {
    margin-bottom: 20px;
  }

  h1 {
    margin-bottom: 20px;
  }

  .lead {
    font-size: 1.1875rem;
    line-height: 1.55;
    max-width: 560px;
    margin-bottom: 32px;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  .diagram {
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
