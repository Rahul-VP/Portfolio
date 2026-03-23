import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Toaster } from './components/ui/toaster';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
// import Certificates from './components/Certificates';
import Contact from './components/Contact';
import SEO from './components/SEO';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <SEO />
        <Header />
        <main>
          <Home />
          <About />
          <Projects />
          {/* <Certificates /> */}
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;