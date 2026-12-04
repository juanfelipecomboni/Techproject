import React from "react"
import Hero from "../components/sections/Hero"
import VendorStrip from "../components/sections/VendorStrip"
import Services from "../components/sections/Services"
import About from "../components/sections/About"
import CtaBand from "../components/sections/CtaBand"
import Contact from "../components/Contact/contact"
import brand from "../constants/brand"

const services = [
  {
    title: "Network & Wi-Fi",
    icon: "network",
    text:
      "LAN, WAN and SD-WAN design. Switching, routing and VLANs. Wi-Fi surveys and rollout, multi-site and ISP migrations.",
  },
  {
    title: "Firewall & Security",
    icon: "shield",
    text:
      "Firewall design and hardening, site-to-site and remote access VPN, zero-trust segmentation and network security assessments.",
  },
  {
    title: "Cloud & Identity",
    icon: "identity",
    text:
      "Azure and AWS networking, Microsoft 365 and Okta migrations, Active Directory and Azure AD, PowerShell automation.",
  },
]

const facts = [
  { label: "Experience", value: "10+ years in enterprise networking" },
  { label: "Rollouts", value: "30+ sites deployed" },
  { label: "Platforms", value: "Cisco, Fortinet, Meraki, Palo Alto, Juniper" },
  { label: "Languages", value: "English and Spanish" },
  { label: "Based in", value: brand.location },
]

const HomePage = () => (
  <>
    <Hero
      eyebrow={`Network architecture · ${brand.locationShort}`}
      title="Network infrastructure designed, built and secured by an engineer who runs it."
      lead="Network infrastructure architecture, firewall security and cloud migrations for businesses that can't afford downtime. Se habla español."
      primaryCta={{ href: "#contact", label: "Request a quote" }}
      secondaryCta={{ href: "#services", label: "See services" }}
    />

    <VendorStrip
      vendors={[
        "Cisco",
        "Fortinet",
        "Palo Alto",
        "Meraki",
        "Juniper",
        "Microsoft 365",
        "Okta",
      ]}
    />

    <Services
      id="services"
      eyebrow="Services"
      title="Scoped to your environment"
      intro="Every engagement is quoted per project. Tell me what you're running and where you want to be."
      items={services}
    />

    <About
      id="about"
      eyebrow="About"
      title="Built on field-tested experience"
      facts={facts}
    >
      <p>
        {brand.name} designs and deploys enterprise-grade networks for businesses
        with real uptime requirements. I handle the architecture, the build and
        the cutover, so your network works the first time and stays that way.
      </p>
      <p>
        Planned cutovers and after-hours changes keep your business running.
        I'm vendor-neutral, so the gear is matched to your needs and budget,
        and you get clear communication in English or Spanish from planning to
        handoff.
      </p>
    </About>

    <CtaBand
      title="Planning a network project?"
      text="Tell me about your environment. I'll follow up to scope the work and send a quote."
      cta={{ href: "#contact", label: "Request a quote" }}
    />

    <Contact
      eyebrow="Contact"
      title="Request a quote"
      subtitle="Tell me about your environment and what you need. I'll follow up to scope the work and send you a quote."
    />
  </>
)

export default HomePage
