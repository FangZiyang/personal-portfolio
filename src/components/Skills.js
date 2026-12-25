import React from 'react';
import { skillGroups } from '../data';
import { CategoryIcon } from '../icons';

export const Skills = () => (
  <section id="skills" className="section split" aria-labelledby="skills-title">
    <h2 id="skills-title">Skills</h2>
    <div className="skills">
      {skillGroups.map(group => (
        <div key={group.title}>
          <h3><CategoryIcon name={group.icon} aria-hidden />{group.title}</h3>
          <p>{group.skills}</p>
        </div>
      ))}
    </div>
  </section>
);
