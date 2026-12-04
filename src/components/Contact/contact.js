import React from "react"
import styled from "styled-components"

// Quote request form, handled by Netlify Forms.
// Netlify needs data-netlify and the hidden form-name field to detect it at build time.
const Contact = ({ id = "contact", eyebrow, title, subtitle }) => (
  <ContactWrapper id={id}>
    <div className="container inner">
      <div className="intro">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <form
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p className="sr-only">
          <label>
            Leave this empty: <input name="bot-field" />
          </label>
        </p>

        <div className="row">
          <Field id="name" label="Name" required autoComplete="name" />
          <Field id="company" label="Company or school" autoComplete="organization" />
        </div>
        <div className="row">
          <Field id="email" label="Email" type="email" required autoComplete="email" />
          <Field id="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="message">What do you need?</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            placeholder="Sites, number of users, current gear, timeline..."
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Request a quote
        </button>
      </form>
    </div>
  </ContactWrapper>
)

const Field = ({ id, label, type = "text", ...rest }) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <input id={id} name={id} type={type} {...rest} />
  </div>
)

const ContactWrapper = styled.section`
  padding: 88px 0;

  .inner {
    display: flex;
    flex-wrap: wrap;
    gap: 48px;
  }

  .intro {
    flex: 1 1 340px;
    min-width: 0;

    h2 {
      margin-bottom: 16px;
    }

    p:last-child {
      font-size: 1.0625rem;
    }
  }

  form {
    flex: 2 1 520px;
    min-width: 0;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    background: var(--card);
    padding: 28px;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 0 20px;
  }

  .field {
    margin-bottom: 20px;
  }

  label {
    display: block;
    font-family: var(--mono);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-bottom: 6px;
  }

  input,
  textarea {
    width: 100%;
    font: inherit;
    font-size: 1rem;
    color: var(--ink);
    background: var(--input-bg);
    border: 1px solid var(--line-strong);
    border-radius: 4px;
    padding: 12px 14px;

    &:focus {
      border-color: var(--accent);
      outline: none;
      box-shadow: 0 0 0 3px var(--focus-ring);
    }
  }

  textarea {
    resize: vertical;
  }

  button {
    font-family: var(--sans);
  }
`

export default Contact
