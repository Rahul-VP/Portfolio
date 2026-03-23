import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';
import { portfolioData } from '../mock';

const Home = () => {
  const { personal } = portfolioData;

  const technologiesAndTools = [
    'Java',
    'Python',
    'C',
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'React.js',
    'Node.js',
    'Spring Boot',
    'REST APIs',
    'TensorFlow',
    'MySQL',
    'MongoDB',
    'Selenium',
    'Postman',
    'GitHub',
    'VS Code',
    'IntelliJ',
    'Vercel',
    'Render',
    'CI/CD'
  ];

  const chipStyles = [
    'from-blue-500 to-indigo-500',
    'from-indigo-500 to-purple-500',
    'from-purple-500 to-pink-500',
    'from-cyan-500 to-blue-500'
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="home" className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative min-h-[100vh] flex items-center justify-center">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-r from-pink-400 to-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8 animate-in fade-in-50 duration-1000">
            {/* Avatar */}
            <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40 group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-spin-slow" />
              <div className="absolute inset-1 bg-background rounded-full" />
              <img
                src={personal.avatar}
                alt={personal.name}
                className="absolute inset-2 w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Greeting */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 dark:from-white dark:via-purple-100 dark:to-blue-100 bg-clip-text text-transparent">
                  Hi, I'm{' '}
                </span>
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {personal.name}
                </span>
              </h1>
              
              <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
                {personal.title}
              </p>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {personal.bio}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button 
                onClick={() => scrollToSection('projects')}
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
              >
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 hover:bg-muted/50 transition-all duration-300 transform hover:scale-105 group"
              >
                Download CV
                <Download className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-6 pt-8">
              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted/50 hover:bg-muted hover:scale-110 transition-all duration-300 group"
              >
                <Github className="h-6 w-6 group-hover:text-primary" />
              </a>
              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted/50 hover:bg-muted hover:scale-110 transition-all duration-300 group"
              >
                <Linkedin className="h-6 w-6 group-hover:text-primary" />
              </a>
              <a
                href={`mailto:${portfolioData.social.email}`}
                className="p-3 rounded-full bg-muted/50 hover:bg-muted hover:scale-110 transition-all duration-300 group"
              >
                <Mail className="h-6 w-6 group-hover:text-primary" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Technologies & Tools */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-10">
            <h2 className="text-3xl md:text-4xl font-bold leading-[1.2] pb-1 bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Technologies &amp; Tools I Work With
            </h2>

            <div className="max-w-6xl mx-auto rounded-3xl border border-border/50 bg-card/60 backdrop-blur-sm p-6 md:p-10 shadow-xl">
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {technologiesAndTools.map((item, index) => (
                <span
                  key={item}
                  className={`inline-flex items-center rounded-2xl bg-gradient-to-r ${chipStyles[index % chipStyles.length]} px-4 md:px-5 py-2.5 md:py-3 text-sm md:text-base font-semibold tracking-wide text-white shadow-md ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  {item}
                </span>
              ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button 
                variant="outline"
                onClick={() => scrollToSection('about')}
              >
                Learn More About Me
              </Button>
              {/* <Button 
                variant="outline"
                onClick={() => scrollToSection('certificates')}
              >
                View My Certifications
              </Button> */}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to work together?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting projects.
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('contact')}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;