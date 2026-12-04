import React from "react"
import "./reset.css"
import Navbar from "./Navbar"
import Footer from "./Footer"
import Seo from "../components/Seo/seo"
import GlobalStyles from "../styles/GlobalStyles"
import TypographyStyles from "../styles/TypographyStyles"
import Logo from "../images/TechXpert-Logo2.png" // keep in sync with brand.logoFile

const Layout = ({ children }) => (
  <>
    <Seo />
    <GlobalStyles />
    <TypographyStyles />
    <Navbar Logo={Logo} />
    <main id="top">{children}</main>
    <Footer />
  </>
)

export default Layout
