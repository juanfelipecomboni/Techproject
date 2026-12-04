import React, { useEffect, useState } from "react"
import styled from "styled-components"
import { FiSun, FiMoon } from "react-icons/fi"

// Light/dark switch. The initial theme is set before first paint by the
// inline script in gatsby-ssr.js; this button flips it and remembers the choice.
const ThemeToggle = () => {
  const [theme, setTheme] = useState(null) // null until mounted (avoids SSR mismatch)

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "dark")
  }, [])

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem("theme", next)
    } catch (e) {
      // storage blocked (private mode): theme still switches for this visit
    }
    setTheme(next)
  }

  const label =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode"

  return (
    <Button type="button" onClick={toggle} aria-label={label} title={label}>
      {theme === "light" ? <FiMoon /> : <FiSun />}
    </Button>
  )
}

const Button = styled.button`
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--line-strong);
  background: transparent;
  color: var(--ink);
  font-size: 1.125rem;
  cursor: pointer;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
`

export default ThemeToggle
