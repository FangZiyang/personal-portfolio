import React from 'react';
import { currentRole, experiences } from '../data';
import { CompanyLogo } from './CompanyLogo';
import { Gallery } from './Lightbox';

const Role = ({ job }) => (
  <span className="row-data">
    <CompanyLogo logo={job.logo} mono={job.company[0]} alt="" />
    <span className="row-name">
      <span>{job.company}</span>
      <span>{job.role}</span>
    </span>
    {job.date ? (
      <span className="row-meta">
        <span>{job.date}</span>
        <span>{job.location}</span>
      </span>
    ) : <span className="current">Present</span>}
  </span>
);

export const Experience = () => (
  <section className="section split" id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    <div className="rows">
      <div className="row current-row"><Role job={currentRole} /></div>
      {experiences.map(job => (
        <details className="row" key={job.company}>
          <summary>
            <Role job={job} />
            <span className="expand" aria-hidden />
          </summary>
          {job.work.map(item => (
            <div className="work" key={item.title}>
              <h3>{item.title}</h3>
              <ul>{item.bullets.map(text => <li key={text}>{text}</li>)}</ul>
              <p className="stack">{item.stack}</p>
              {item.diagrams && <Gallery images={item.diagrams} />}
            </div>
          ))}
        </details>
      ))}
    </div>
  </section>
);
