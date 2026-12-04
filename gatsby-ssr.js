import React from "react"
import Layout from "./src/components/layout"

export function wrapPageElement({ element, props }) {
  return <Layout {...props}>{element}</Layout>
}

// Apply the saved theme before the page paints, so light-mode visitors
// don't see a flash of the dark default. Dark unless the visitor chose light.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}else{document.documentElement.dataset.theme="dark"}}catch(e){document.documentElement.dataset.theme="dark"}})();`

export function onRenderBody({ setHeadComponents }) {
  setHeadComponents([
    <script key="theme" dangerouslySetInnerHTML={{ __html: themeScript }} />,
  ])
}
