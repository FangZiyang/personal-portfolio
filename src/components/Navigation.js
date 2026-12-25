import React, { useEffect, useRef, useState } from 'react';
import { navSections, profile } from '../data';
import { ArrowRight, LinkedIn } from '../icons';

const sectionId = label => label.toLowerCase().replace(/ /g, '-');

export const Navigation = () => {
  const [active, setActive] = useState('about');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    // The initial fragment may arrive before React has mounted the sections.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });

    const sections = navSections.map(label => document.getElementById(sectionId(label)));
    const update = () => {
      const current = sections.filter(s => s.getBoundingClientRect().top <= window.innerHeight * 0.33);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? sections.at(-1).id : current.at(-1)?.id || 'about');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = event => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    const escape = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header className="header" ref={header}>
      <nav className="container nav" aria-label="Main">
        <a href="#home" onClick={() => setOpen(false)} aria-label="Ryan Fang, home" className="brand">
          RF<span>.</span>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link" onClick={() => setOpen(false)}>
          <LinkedIn aria-hidden /> Get in touch <ArrowRight className="diagonal" aria-hidden />
        </a>
        <button className="menu" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <div id="sections" className={'links' + (open ? ' is-open' : '')}>
          {navSections.map(label => {
            const id = sectionId(label);
            return (
              <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}>
                {label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
