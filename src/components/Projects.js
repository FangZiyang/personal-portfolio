import React from 'react';
import { projects } from '../data';
import { ArrowRight, Github } from '../icons';
import { Architecture } from './Architecture';

export const Projects = () => (
  <section id="projects" className="section" aria-labelledby="projects-title">
    <h2 id="projects-title">Personal projects</h2>
    {projects.map(project => (
      <article key={project.id} id={project.id} className="project">
        <div className="project-copy">
          <div className={'project-art ' + project.id}>
            <img src={process.env.PUBLIC_URL + '/icon/' + project.logo} alt={project.reference}
              loading="lazy" decoding="async" />
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p>{project.detail}</p>
          <p className="stack">{project.stack}</p>
          {project.link && (
            <a className="source" href={project.link} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden />View on GitHub<ArrowRight className="diagonal" aria-hidden />
            </a>
          )}
        </div>
        <Architecture id={project.id} />
      </article>
    ))}
  </section>
);
