import React from 'react';
import { currentRole, experiences, grocery } from '../data';
import { CompanyLogo } from './CompanyLogo';
import { Architecture } from './Architecture';
import { Drawing } from './SketchArt';

const Employer = ({ job }) => (
  <header className="row-data">
    <CompanyLogo logo={job.logo} mono={job.company[0]} alt="" />
    <div className="row-name">
      <h3>{job.company}</h3>
      <span>{job.role}</span>
    </div>
    {job.date ? (
      <div className="row-meta">
        <span>{job.date}</span>
        <span>{job.location}</span>
      </div>
    ) : <span className="current">Present</span>}
  </header>
);

const Feature = ({ feature }) => (
  <section id={feature.id} className="feature" aria-label={feature.label}>
    <div className="feature-story">
      <p className="eyeline">{feature.label}</p>
      <h4>{feature.title}</h4>
      <p>{feature.description}</p>
      <p>{feature.contribution}</p>
      <p className="stack">{feature.stack}</p>
    </div>
    <div className="screens">
      {feature.screens.map(([file, height, name, alt]) => (
        <figure key={file} style={{ '--ratio': 768 / height }}>
          <img src={process.env.PUBLIC_URL + '/meituan/' + file + '.webp'}
            width="768" height={height} alt={alt} loading="lazy" decoding="async" />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
    <ol className="service-path" aria-label={feature.label + ' workflow'}>
      {feature.steps.map(([art, name, text]) => (
        <li key={name}>
          <svg viewBox="0 0 120 84" className="step-art" aria-hidden="true">
            <Drawing name={art} x={60} y={42} />
          </svg>
          <div><strong>{name}</strong>{text}</div>
          <svg viewBox="0 0 44 22" className="step-arrow" aria-hidden="true">
            <path d="M3 14Q20 6 40 12M32 4l8 8-10 6" />
          </svg>
        </li>
      ))}
    </ol>
  </section>
);

const Grocery = () => (
  <article id="meituan" className="position">
    <Employer job={grocery} />
    <div className="grocery-heading">
      <h4>Meituan Grocery</h4>
      <p>I worked on the services behind product listings and flash sales, from the prices shoppers saw in search to the order of deals when a sale went live.</p>
    </div>
    <dl className="metrics" aria-label="Product list performance">
      {grocery.metrics.map(([value, label]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
    <p className="localization">English recreations of the app screens. Prices are in Chinese yuan (CN¥).</p>
    {grocery.features.map(feature => <Feature key={feature.id} feature={feature} />)}
  </article>
);

export const Experience = () => (
  <section className="section experience" id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    <div className="rows">
      <div className="current-row"><Employer job={currentRole} /></div>
      {experiences.map(job => (
        <article className="position" key={job.id} id={job.id}>
          <Employer job={job} />
          <div className="case-layout">
            <div className="case-copy">
              <h4>{job.title}</h4>
              <p>{job.description}</p>
              <ul>{job.bullets.map(text => <li key={text}>{text}</li>)}</ul>
              <p className="stack">{job.stack}</p>
            </div>
            <Architecture id={job.id} />
          </div>
        </article>
      ))}
      <Grocery />
    </div>
  </section>
);
