import React, { useEffect, useState } from 'react';
import { profile, currentRole } from '../data';
import { MapPin, ArrowDown, Github, LinkedIn } from '../icons';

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

const artwork = process.env.PUBLIC_URL + '/hero/toronto-agent';

const Studio = () => (
  <div className="studio">
    <picture>
      <source type="image/avif"
        srcSet={[540, 840, 1404].map(w => artwork + '-' + w + '.avif ' + w + 'w').join(', ')}
        sizes="(max-width: 760px) min(92vw, 582px), (max-width: 1372px) 50vw, 670px" />
      <img src={artwork + '.webp'} width="1080" height="720" fetchpriority="high"
        alt="A smiling robot coding by Lake Ontario, with Toronto’s CN Tower across the water." />
    </picture>
    <svg className="studio-ink" viewBox="0 0 1536 1024" aria-hidden="true" fill="none"
      strokeLinecap="round" strokeLinejoin="round">
      <g className="steam" stroke="#6b7e8d" strokeWidth="5">
        <path d="M257 702c-34-37 34-54 4-90" />
        <path d="M299 694c-24-29 24-44 5-74" />
      </g>
      <g className="signal" stroke="#167d83" strokeWidth="7">
        <path d="M1090 68l28-7 M1086 99l19 12 M1072 31l13-18" />
      </g>
      <g className="spark" stroke="#164963" strokeWidth="4" fill="#ffcb64">
        <path d="M1291 215q5 31 34 34-29 5-34 35-4-29-33-35 28-4 33-34Z"/>
        <path d="M1354 179q3 17 19 20-16 2-19 19-3-17-19-19 16-3 19-20Z"/>
      </g>
    </svg>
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
        I build backend systems and <a href="#rbc">AI agents</a>. At <a href="#meituan">Meituan</a>, I optimized a grocery service that handled <strong>57,000 queries per second</strong>.
      </p>
      <div className="actions">
        <a className="primary" href="#case-studies">
          Explore my work <ArrowDown aria-hidden />
        </a>
        <SocialLinks />
      </div>
    </div>
    <Studio />
  </section>
);
