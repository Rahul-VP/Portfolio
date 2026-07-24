import React from 'react';
import { portfolioData } from '../mock';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Calendar, Award, Code } from 'lucide-react';

const About = () => {
  const { personal } = portfolioData;

  const aboutParagraphs = [
    'Hello, I\'m Rahul V P - a full-stack developer with a strong foundation in building scalable and intelligent web applications. I specialize in combining modern frontend technologies like React with robust backend systems using Java and Spring Boot.',
    'I enjoy working on real-world problems, especially where software meets innovation, such as AI-driven applications and automation systems. From developing REST APIs to designing responsive user interfaces, I focus on writing clean, maintainable code that delivers performance and reliability.',
    'I\'m constantly learning and exploring new technologies, aiming to build impactful solutions that are both efficient and user-focused.'
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {/* Header */}
          <div className="text-center space-y-6 animate-in fade-in-50 duration-1000">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              About Me
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Get to know more about my journey, skills, and passion for creating amazing digital experiences.
            </p>
          </div>

          {/* Personal Info */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in slide-in-from-left-5 duration-1000">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-20" />
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            <div className="space-y-6 animate-in slide-in-from-right-5 duration-1000">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">{personal.name}</h2>
                <p className="text-xl text-primary font-medium">{personal.title}</p>
                
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{personal.location}</span>
                </div>
              </div>

              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="font-medium">3+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="font-medium">10+ Projects Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  <span className="font-medium">Full-Stack Developer</span>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold leading-[1.2] pb-1 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Education
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                My professional journey and key milestones in software development.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />
                
                {/* Timeline items */}
                <div className="space-y-8">
                  {[
                    {
                      year: "JAN 2026 - MAY 2026",
                      title: "AI/ML Development",
                      company: "Experimind Labs Pvt. Ltd.",
                      description: "Internship focused on developing AI-driven solutions and machine learning models for real-world applications."
                    },
                    {
                      year: "AUG 2024 - JUN 2026",
                      title: "MASTER OF COMPUTER APPLICATIONS",
                      company: "NMAM INSTITUTE OF TECHNOLOGY, NITTE",
                      description: "Pursuing advanced studies in computer applications with a focus on software development and emerging technologies."
                    },
                    {
                      year: "2021 - 2024",
                      title: "Bachelor of Science in Computer Science",
                      company: "SDM College, Ujire",
                      description: "Completed undergraduate studies with a strong foundation in programming, algorithms."
                    },
                  ].map((item, index) => (
                    <div key={index} className="relative flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-3 h-3 bg-white rounded-full" />
                      </div>
                      
                      <Card className="flex-1 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                        <CardContent className="p-6">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-xs">
                                {item.year}
                              </Badge>
                            </div>
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <p className="text-primary font-medium">{item.company}</p>
                            <p className="text-muted-foreground">{item.description}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
