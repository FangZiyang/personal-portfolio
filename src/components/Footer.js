import React from 'react';
import { profile } from '../data';
import { ArrowRight, ArrowDown, LinkedIn } from '../icons';

export const Footer = () => (
  <footer className="container" id="contact">
    <h2 className="section">
      <a className="contact" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        Get in touch
        <svg className="flourish" viewBox="0 0 300 60" fill="none" aria-hidden>
          <path d="M4 40C60 3 127 11 120 36C112 67 60 47 100 23C153 -8 207 58 292 19M273 16L294 18L281 34"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="linkedin-button">
          <LinkedIn aria-hidden />LinkedIn<ArrowRight className="diagonal" aria-hidden />
        </span>
      </a>
    </h2>
    <div className="baseline">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#home">Back to top <ArrowDown aria-hidden /></a>
    </div>
  </footer>
);
