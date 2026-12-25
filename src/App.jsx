import React from 'react';
import { figures, work, roles, projects, skills, credentials } from './content.js';

const base = import.meta.env.BASE_URL;
const photo = `${base}amit-manna.jpg`;
const resume = `${base}Amit_Manna_Resume.pdf`;
const email = 'akrmanna95@gmail.com';
const linkedin = 'https://www.linkedin.com/in/amit-manna-672a85343/';
const whatsapp = 'https://wa.me/918918528110?text=Hi%20Amit%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect.';

const Section = ({ id, title, children }) => (
  <section id={id} className="section wrap">
    <h2>{title}</h2>
    {children}
  </section>
);

export default function App() {
  return (
    <>
      <header className="top wrap">
        <a className="name" href="#home">Amit Manna</a>
        <nav aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="home">
        <div className="hero wrap">
          <div className="intro">
            <h1>I keep syndicated loans moving, accurately and on time.</h1>
            <p>
              Banking operations professional in Gurugram with 6+ years in loan syndication,
              agency servicing and commercial lending at National Australia Bank, Bank of America
              and eClerx.
            </p>
            <div className="actions">
              <a className="button solid" href={resume} download>Download resume</a>
              <a className="button" href="#contact">Get in touch</a>
            </div>
          </div>
          <img className="portrait" src={photo} alt="Amit Manna" width="822" height="956" />
        </div>

        <dl className="figures wrap">
          {figures.map(([value, label]) => (
            <div key={value}><dt>{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>

        <Section id="experience" title="Experience">
          <ol className="roles">
            {roles.map((r) => (
              <li key={r.title + r.company}>
                <p className="dates">{r.dates}</p>
                <div>
                  <h3>{r.title}</h3>
                  <p className="company">{r.company}</p>
                  <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="work" title="Signature work">
          <div className="tombstones">
            {work.map((w) => (
              <article key={w.title}>
                <h3>{w.title}</h3>
                <p className="place">{w.place}</p>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}><h3>{p.name}</h3><p>{p.text}</p></article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="rows">
            {skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </Section>

        <Section id="credentials" title="Credentials">
          <dl className="rows">
            {credentials.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v.map((x) => <p key={x}>{x}</p>)}</dd></div>
            ))}
          </dl>
          <p className="outside">Outside work I play guitar, sing and train.</p>
        </Section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Let’s talk</h2>
            <p>I’m open to interesting opportunities, collaborations and good conversations.</p>
            <div className="actions">
              <a className="button solid" href={`mailto:${email}`}>Email me</a>
              <a className="button" href={whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp</a>
              <a className="button" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <p className="address">{email}</p>
            <p className="copy">© 2026 Amit Manna</p>
          </div>
        </section>
      </main>
    </>
  );
}
