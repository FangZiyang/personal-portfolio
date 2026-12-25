import React, { useRef } from 'react';
import { projects } from '../data';
import { ArrowRight, Github } from '../icons';
import { CloseButton, Gallery } from './Lightbox';

const Project = ({ project }) => {
  const panel = useRef(null);
  const { title, description, logo, reference, stack, flow, diagrams, link } = project;
  const art = (
    <span className={'project-art ' + logo.split('.')[0]}>
      <img src={process.env.PUBLIC_URL + '/icon/' + logo} alt={reference} />
    </span>
  );

  return (
    <article className="project">
      <button className="preview" onClick={() => panel.current.showModal()}
        aria-label={'Explore ' + title} aria-haspopup="dialog">
        {art}
        <span className="project-name">{title}<ArrowRight aria-hidden /></span>
      </button>
      <p>{description}</p>
      <ul className="technologies" aria-label="Technologies">
        {stack.split(', ').map(item => <li key={item}>{item}</li>)}
      </ul>
      <dialog className="panel" aria-label={title} ref={panel}
        onClick={event => { if (event.target === panel.current) panel.current.close(); }}>
        <div className="panel-body">
          <CloseButton />
          <div className="notes">
            <div>
              {art}
              <h3>{title}</h3>
              <p>{description}</p>
              <p className="stack">{stack}</p>
            </div>
            <div>
              <ol>
                {flow.map(([label, text]) => (
                  <li key={label}><h4>{label}</h4>{text}</li>
                ))}
              </ol>
              {diagrams && <Gallery images={diagrams} />}
              {link && (
                <a className="primary" href={link} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden /> View on GitHub <ArrowRight className="diagonal" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </article>
  );
};

export const Projects = () => (
  <section id="projects" className="section" aria-labelledby="projects-title">
    <h2 id="projects-title">Personal projects</h2>
    <div className="projects">
      {projects.map(project => <Project key={project.title} project={project} />)}
    </div>
  </section>
);
