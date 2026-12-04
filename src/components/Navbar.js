import React, { useState } from "react"
import styled from "styled-components"
import { mainMenuItems } from "../constants/links"
import brand from "../constants/brand"
import ThemeToggle from "./ThemeToggle"

const Navbar = ({ Logo }) => {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <NavStyles>
      <div className="container bar">
        <a href="#top" className="brand" onClick={close}>
          <img src={Logo} alt={`${brand.name} home`} width="150" height="38" />
        </a>

        <div className="right">
        <ThemeToggle />
        <button
          className={isOpen ? "toggle open" : "toggle"}
          type="button"
          onClick={() => setIsOpen(open => !open)}
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="main-nav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        </div>

        <ul id="main-nav" className={isOpen ? "links show" : "links"}>
          {mainMenuItems.map(item => (
            <li key={item.href}>
              <a href={item.href} onClick={close}>
                {item.text}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn btn-primary" onClick={close}>
              Request a quote
            </a>
          </li>
        </ul>
      </div>
    </NavStyles>
  )
}

const NavStyles = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--bg);
  border-bottom: 1px solid var(--line);

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 72px;
    position: relative;
  }

  .brand img {
    display: block;
    width: 150px;
    height: auto;
    filter: var(--logo-filter);
  }

  .right {
    display: flex;
    align-items: center;
    gap: 8px;
    order: 3;
    margin-left: 20px;
  }

  .links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 28px;

    a:not(.btn) {
      color: var(--ink);
      text-decoration: none;
      font-size: 0.9375rem;
      &:hover { color: var(--accent); }
    }
  }

  .toggle {
    display: none;
    width: 44px;
    height: 44px;
    background: transparent;
    border: 0;
    padding: 10px;
    cursor: pointer;

    span {
      display: block;
      height: 2px;
      background: var(--ink);
      margin: 5px 0;
      transition: transform 0.2s, opacity 0.2s;
    }

    &.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    &.open span:nth-child(2) { opacity: 0; }
    &.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  }

  @media (max-width: 860px) {
    .toggle { display: block; }
    .right { margin-left: 0; }

    .links {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      background: var(--bg);
      border-bottom: 1px solid var(--line);
      padding: 8px 24px 20px;

      &.show { display: flex; }

      li a:not(.btn) {
        display: block;
        padding: 14px 0;
        font-size: 1.0625rem;
      }

      .btn { display: block; text-align: center; margin-top: 8px; }
    }
  }
`

export default Navbar
