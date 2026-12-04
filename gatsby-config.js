/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.org/docs/gatsby-config/
 */

const path = require(`path`)
const brand = require("./src/constants/brand")

module.exports = {
  siteMetadata: {
    title: brand.name,
    titleTemplate: "%s | Network Infrastructure Architecture",
    description: "Network infrastructure design, firewall security and cloud migrations for businesses. Cisco, Fortinet, Meraki, Palo Alto. English and Spanish.",
    siteUrl: "https://thestartup.netlify.com",
    author: "Juan Felipe Comboni",
    authorSite: "",
    image: "",
    twitterUsername: "",
  },
  plugins: [
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: path.join(__dirname, `src`, `images`),
      },
    },
    `gatsby-plugin-styled-components`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-sitemap`,
    
  ],
}
