import React from "react"
import Banner from "../components/Banner/banner"
import TextBlock from "../components/TextBlock/textBlock"
import TextBlockImg from "../components/TextBlockImg/textBlockImg"
import Perk from "../components/Perk/perk"
import Button from "../components/Button/button"
import Packages from "../components/Packages/packages"
import Package from "../components/Package/package"
import Contact from "../components/Contact/contact"
import { Link } from "react-scroll"

import perk1Img from "../images/speed.svg"
import perk2Img from "../images/piggy-bank.svg"
import perk3Img from "../images/friendly-staff.svg"

import { IconContext } from "react-icons"
import { MdDone } from "react-icons/md"

const HomePage = () => {
  return (
    <>
      <Banner />
      <TextBlock
        id="about"
        title="Network infrastructure designed, built and secured by an engineer who runs it"
        paragraph="TechXpert designs and deploys enterprise-grade networks for businesses with real uptime requirements. With 10+ years across Cisco, Fortinet, Meraki and Palo Alto, including rollouts across 30+ sites, I handle the architecture, the build and the cutover, so your network works the first time and stays that way. Se habla espanol."
      >
        <Link to="perks" smooth={true} duration={500}>
          <Button label="Tell Me More" cta="Tell Me More!" />
        </Link>
      </TextBlock>
      <TextBlockImg
        id="perks"
        title="Built on field-tested experience"
        subtitle="Multi-site enterprise networks, firewall hardening and large migrations, delivered under real SLAs."
      >
        <div className="flex-container trio-block">
          <Perk
            img={perk1Img}
            alt="Zero-downtime deployments"
            title="Zero downtime"
            content="Planned cutovers and after-hours changes so your business keeps running"
          />
          <Perk
            img={perk2Img}
            alt="Multi-vendor expertise"
            title="Vendor-neutral"
            content="Cisco, Fortinet, Meraki, Palo Alto and Juniper, matched to your needs and budget"
          />
          <Perk
            img={perk3Img}
            alt="Bilingual support"
            title="Bilingual"
            content="Clear communication in English and Spanish, from planning to handoff"
          />
        </div>
      </TextBlockImg>
      <Packages
        title="Our Services"
        para="Scoped to your environment and quoted per project. Request a quote to get started."
      >
        <IconContext.Provider
          value={{
            color: "#7FFF00",
            size: "1.2em",
            style: { verticalAlign: "middle", marginRight: "5px" },
          }}
        >
          <Package title="Network & Wi-Fi">
            <ul>
              <li>
                <MdDone />
                LAN, WAN, SD-WAN design
              </li>
              <li>
                <MdDone />
                Switching, routing, VLANs
              </li>
              <li>
                <MdDone />
                Wi-Fi surveys and rollout
              </li>
              <li>
                <MdDone />
                Multi-site and ISP migrations
              </li>
            </ul>
            <Link to="contact" smooth={true} duration={500}>
              <Button label="Request a quote" cta="Request a quote" />
            </Link>
          </Package>
          <Package title="Firewall & Security" active={true}>
            <ul>
              <li>
                <MdDone />
                Firewall design and hardening
              </li>
              <li>
                <MdDone />
                Site-to-site and remote access VPN
              </li>
              <li>
                <MdDone />
                Zero-trust and segmentation
              </li>
              <li>
                <MdDone />
                Network security assessments
              </li>
            </ul>
            <Link to="contact" smooth={true} duration={500}>
              <Button label="Request a quote" cta="Request a quote" />
            </Link>
          </Package>
          <Package title="Cloud & Identity">
            <ul>
              <li>
                <MdDone />
                Azure and AWS networking
              </li>
              <li>
                <MdDone />
                M365 and Okta migrations
              </li>
              <li>
                <MdDone />
                Active Directory and Azure AD
              </li>
              <li>
                <MdDone />
                PowerShell automation
              </li>
            </ul>
            <Link to="contact" smooth={true} duration={500}>
              <Button label="Request a quote" cta="Request a quote" />
            </Link>
          </Package>
        </IconContext.Provider>
      </Packages>
      <Contact
        id="contact"
        title="Planning a network project?"
        subtitle="Tell me about your environment and what you need. I'll follow up to scope the work and send you a quote."
      />
    </>
  )
}

export default HomePage