import React from "react"
import styled from "styled-components"

// Decorative "site health" console for the hero. Illustration only, not live data.
const rows = [
  { name: "fw-01 · FortiGate", status: "online" },
  { name: "core-sw · Cisco", status: "online" },
  { name: "wifi · 14 APs", status: "online" },
  { name: "vpn · branch-2", status: "review" },
]

const StatusPanel = () => (
  <Panel aria-hidden="true">
    <div className="head">
      <span>site health</span>
      <span>main-office</span>
    </div>
    <ul>
      {rows.map(r => (
        <li key={r.name}>
          <span>{r.name}</span>
          <span className={r.status}>
            {r.status === "online" ? "● online" : "▲ review"}
          </span>
        </li>
      ))}
    </ul>
    <div className="note">illustration only</div>
  </Panel>
)

const Panel = styled.div`
  background: var(--card);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  padding: 22px;
  font-family: var(--mono);
  font-size: 0.8125rem;
  color: var(--ink);

  .head {
    display: flex;
    justify-content: space-between;
    color: var(--muted);
    margin-bottom: 16px;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 12px 14px;
  }

  .online { color: var(--accent); }
  .review { color: var(--amber); }

  .note {
    color: var(--muted);
    margin-top: 14px;
    font-size: 0.75rem;
  }
`

export default StatusPanel
