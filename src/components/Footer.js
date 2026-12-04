import React from "react"
import styled from "styled-components"
import { socialMenuItems } from "../constants/menu-items"
import brand from "../constants/brand"

const Footer = () => (
  <FooterStyles>
    <div className="container row">
      <span>&copy; {new Date().getFullYear()} {brand.name} · {brand.location}</span>
      <ul>
        {socialMenuItems.map(item => (
          <li key={item.name}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.icon}
              <span className="sr-only">{item.name}</span>
            </a>
          </li>
        ))}
        <li className="lang">English · Español</li>
      </ul>
    </div>
  </FooterStyles>
)

const FooterStyles = styled.footer`
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.875rem;

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: center;
    justify-content: space-between;
    padding-top: 28px;
    padding-bottom: 28px;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 20px;
    align-items: center;
  }

  a {
    color: var(--muted);
    font-size: 1.25rem;
    display: inline-flex;
    &:hover { color: var(--accent); }
  }

  .lang {
    font-family: var(--mono);
  }
`

export default Footer
