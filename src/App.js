import React from 'react';
import Sidebar from './components/Sidebar';
import About from './components/About';
import Skills from './components/Skills';
import Interests from './components/Interests';
import Projects from './components/Projects';

function App() {
  return (
    <div className="main-layout">
      <Sidebar />

      <div className="content">
        <About />
        <Skills />
        <Interests />
        <Projects />
      </div>
    </div>
  );
}

export default App;