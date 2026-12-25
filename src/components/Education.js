import React from 'react';
import { education } from '../data';
import { CompanyLogo } from './CompanyLogo';

export const Education = () => (
  <section id="education" className="section resume-list" aria-labelledby="education-title">
    <h2 id="education-title">Education</h2>
    <div className="rows">
      {education.map(edu => (
        <div className="row row-data" key={edu.school}>
          <CompanyLogo logo={edu.logo} mono={edu.school[0]} alt="" />
          <div className="row-name">
            <h3>{edu.school}</h3>
            <span>{edu.degree}</span>
          </div>
          <div className="row-meta">
            <span>{edu.date}</span>
            <span>{edu.location}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);
