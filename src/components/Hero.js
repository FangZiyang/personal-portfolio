import React, { useEffect, useState } from 'react';
import { profile, currentRole } from '../data';
import { MapPin, ArrowDown, Github, LinkedIn } from '../icons';
import toronto from '../assets/img/toronto.webp';

const localTime = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: 'America/Toronto', timeZoneName: 'short',
});

const TorontoTime = () => {
  const [time, setTime] = useState(() => localTime.format());
  useEffect(() => {
    const timer = setInterval(() => setTime(localTime.format()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span>{time}</span>;
};

export const SocialLinks = () => (
  <div className="socials">
    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
      <Github aria-hidden />
    </a>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
      <LinkedIn aria-hidden />
    </a>
  </div>
);

export const Hero = () => (
  <section id="about" className="hero" tabIndex={-1}>
    <div className="intro">
      <div className="location">
        <MapPin aria-hidden />{profile.location}<span className="divider" /><TorontoTime />
      </div>
      <h1>{profile.name}<span>.</span></h1>
      <p className="role">
        {currentRole.role} at <strong>{currentRole.company}</strong>
      </p>
      <p className="summary">
        I build backend services and AI infrastructure. At <a href="#meituan">Meituan</a>, I optimized a grocery service that handled 57,000 queries per second.
      </p>
      <div className="actions">
        <a className="primary" href="#experience">
          View experience <ArrowDown aria-hidden />
        </a>
        <SocialLinks />
      </div>
    </div>
    <img className="skyline" src={toronto} width="1536" height="1024"
      alt="Toronto skyline and sailboats on Lake Ontario, drawn in blue ink" />
  </section>
);
