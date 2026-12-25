import React from 'react';
import './App.css';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Experience, CaseStudies } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Footer } from './components/Footer';

function App() {
  return (
    <div id="home">
      <a className="skip" href="#about">Skip to content</a>
      <Navigation />
      <main className="container">
        <Hero />
        <Experience />
        <Education />
        <CaseStudies />
        <Projects />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

export default App;
