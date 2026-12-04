import React from "react"
import styled from "styled-components"

// Decorative "drawing" of a small office network for the hero.
const Topology = () => (
  <Card>
    <div className="label">SITE-01 / TOPOLOGY</div>
    <svg
      viewBox="0 0 340 220"
      role="img"
      aria-label="Diagram of a small office network: firewall, core switch and three segments"
    >
      <g stroke="#0B1F3A" strokeWidth="1.5" fill="none">
        <line x1="170" y1="46" x2="170" y2="95" />
        <line x1="170" y1="123" x2="70" y2="175" />
        <line x1="170" y1="123" x2="170" y2="175" />
        <line x1="170" y1="123" x2="270" y2="175" />
      </g>
      <Node x={125} y={18} w={90} fill="#C2410C" text="FIREWALL" color="#fff" />
      <Node x={125} y={95} w={90} fill="#0B1F3A" text="CORE SW" color="#fff" />
      <Node x={30} y={175} w={80} text="VLAN 10" />
      <Node x={130} y={175} w={80} text="VLAN 20" />
      <Node x={230} y={175} w={80} text="WI-FI" />
    </svg>
  </Card>
)

const Node = ({ x, y, w, text, fill = "#fff", color = "#1F5FD6" }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height="28"
      rx="3"
      fill={fill}
      stroke={fill === "#fff" ? "#1F5FD6" : "none"}
      strokeWidth="1.5"
    />
    <text
      x={x + w / 2}
      y={y + 19}
      textAnchor="middle"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="11.5"
      fill={color}
    >
      {text}
    </text>
  </g>
)

const Card = styled.div`
  background: var(--paper);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  padding: 24px;

  .label {
    font-family: var(--mono);
    font-size: 0.75rem;
    color: var(--muted);
    margin-bottom: 16px;
  }

  svg {
    display: block;
    width: 100%;
    height: auto;
  }
`

export default Topology
