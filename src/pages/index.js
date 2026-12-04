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
        title="Reliable IT support without the guesswork"
        paragraph="TechXpert helps homes and small businesses keep their technology running. From a single laptop that won't boot to a full office network, we find the problem, fix it, and explain what we did in plain language."
      >
        <Link to="perks" smooth={true} duration={500}>
          <Button label="Tell Me More" cta="Tell Me More!" />
        </Link>
      </TextBlock>
      <TextBlockImg
        id="perks"
        title="Hands-on experience you can count on"
        subtitle="Years of work with enterprise networks, firewalls and servers, applied to the problems your business deals with every day."
      >
        <div className="flex-container trio-block">
          <Perk
            img={perk1Img}
            alt="Fast response"
            title="Fast"
            content="Quick response times so a tech problem doesn't stall your day"
          />
          <Perk
            img={perk2Img}
            alt="Clear, fair pricing"
            title="Fair pricing"
            content="Clear quotes up front, with options for one-off fixes or ongoing support"
          />
          <Perk
            img={perk3Img}
            alt="Friendly expert support"
            title="Straight answers"
            content="Expert help explained in plain language, without the jargon"
          />
        </div>
      </TextBlockImg>
      <Packages
        title="Our Services"
        para="Pick what fits. Every engagement starts with a free conversation about what you need."
      >
        <IconContext.Provider
          value={{
            color: "#7FFF00",
            size: "1.2em",
            style: { verticalAlign: "middle", marginRight: "5px" },
          }}
        >
          <Package title="On-Demand">
            <ul>
              <li>
                <MdDone />
                Computer and laptop repair
              </li>
              <li>
                <MdDone />
                Software troubleshooting
              </li>
              <li>
                <MdDone />
                Virus and malware cleanup
              </li>
              <li>
                <MdDone />
                Remote or on-site visits
              </li>
            </ul>
            <Link to="contact" smooth={true} duration={500}>
              <Button label="Request support" cta="Get help" />
            </Link>
          </Package>
          <Package title="Business IT Care" active={true}>
            <ul>
              <li>
                <MdDone />
                Monitoring and maintenance
              </li>
              <li>
                <MdDone />
                Priority response
              </li>
              <li>
                <MdDone />
                Backups and security updates
              </li>
              <li>
                <MdDone />
                One point of contact for all your IT
              </li>
            </ul>
            <Link to="contact" smooth={true} duration={500}>
              <Button label="Ask about Business IT Care" cta="Let's talk" />
            </Link>
          </Package>
          <Package title="Projects">
            <ul>
              <li>
                <MdDone />
                Office network design and setup
              </li>
              <li>
                <MdDone />
                Wi-Fi, switching and firewalls
              </li>
              <li>
                <MdDone />
                Server setup and migration
              </li>
              <li>
                <MdDone />
                Network security reviews
              </li>
            </ul>
            <Link to="contact" smooth={true} duration={500}>
              <Button label="Plan a project" cta="Plan a project" />
            </Link>
          </Package>
        </IconContext.Provider>
      </Packages>
      <Contact
        id="contact"
        title="Tell us what's going on"
        subtitle="Describe the problem or project and we'll get back to you, usually within one business day."
      />
    </>
  )
}

export default HomePage