import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { ExternalLink, Github, Filter, Star, Play, Pause } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [api, setApi] = useState(null);
  const { projects } = portfolioData;

  const filteredProjects = filter === 'all' 
    ? projects 
    : filter === 'featured' 
      ? projects.filter(p => p.featured)
      : projects.filter(p => p.technologies.includes(filter));

  const allTechnologies = [...new Set(projects.flatMap(p => p.technologies))];

  // Auto-play functionality
  useEffect(() => {
    if (!api || !isAutoPlay) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [api, isAutoPlay]);

  // Handle carousel API
  useEffect(() => {
    if (!api) return;

    api.on('select', () => {
      // Reset to first slide when reaching the end for infinite loop
      if (!api.canScrollNext()) {
        setTimeout(() => api.scrollTo(0), 100);
      }
    });
  }, [api]);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 animate-in fade-in-50 duration-1000">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              My Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A collection of projects that showcase my skills and passion for creating impactful digital solutions.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 animate-in slide-in-from-bottom-5 duration-1000">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className="transition-all duration-200 hover:scale-105"
            >
              <Filter className="h-4 w-4 mr-2" />
              All Projects
            </Button>
            <Button
              variant={filter === 'featured' ? 'default' : 'outline'}
              onClick={() => setFilter('featured')}
              className="transition-all duration-200 hover:scale-105"
            >
              <Star className="h-4 w-4 mr-2" />
              Featured
            </Button>
            {allTechnologies.slice(0, 4).map(tech => (
              <Button
                key={tech}
                variant={filter === tech ? 'default' : 'outline'}
                onClick={() => setFilter(tech)}
                className="transition-all duration-200 hover:scale-105"
              >
                {tech}
              </Button>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center items-center gap-4 animate-in slide-in-from-bottom-5 duration-1000">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="flex items-center gap-2"
            >
              {isAutoPlay ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Play
                </>
              )}
            </Button>
            <span className="text-sm text-muted-foreground">
              {filteredProjects.length} projects • Auto-loop {isAutoPlay ? 'ON' : 'OFF'}
            </span>
          </div>

          {/* Projects Carousel */}
          <div className="max-w-6xl mx-auto">
            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: true,
                dragFree: true,
                skipSnaps: false,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {filteredProjects.map((project, index) => (
                  <CarouselItem key={project.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-border/50 overflow-hidden h-full">
                      <div className="relative overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {project.featured && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          </div>
                        )}
                        
                        {/* Quick Actions */}
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm"
                            asChild
                          >
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Live Demo
                            </a>
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm"
                            asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4 mr-1" />
                              Code
                            </a>
                          </Button>
                        </div>
                      </div>

                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                          {project.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-4 flex-1 flex flex-col">
                        <p className="text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 3).map(tech => (
                            <Badge 
                              key={tech} 
                              variant="secondary" 
                              className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                              onClick={() => setFilter(tech)}
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.technologies.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.technologies.length - 3} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Demo
                            </a>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4 mr-1" />
                              Code
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
                
                {/* Duplicate projects for seamless loop */}
                {filteredProjects.map((project, index) => (
                  <CarouselItem key={`${project.id}-duplicate`} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-border/50 overflow-hidden h-full">
                      <div className="relative overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {project.featured && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          </div>
                        )}
                        
                        {/* Quick Actions */}
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm"
                            asChild
                          >
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Live Demo
                            </a>
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm"
                            asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4 mr-1" />
                              Code
                            </a>
                          </Button>
                        </div>
                      </div>

                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                          {project.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-4 flex-1 flex flex-col">
                        <p className="text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 3).map(tech => (
                            <Badge 
                              key={tech} 
                              variant="secondary" 
                              className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                              onClick={() => setFilter(tech)}
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.technologies.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.technologies.length - 3} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Demo
                            </a>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4 mr-1" />
                              Code
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              <CarouselPrevious className="left-2 bg-white/80 hover:bg-white shadow-lg" />
              <CarouselNext className="right-2 bg-white/80 hover:bg-white shadow-lg" />
            </Carousel>
          </div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No projects found for the selected filter.
              </p>
              <Button
                variant="outline"
                onClick={() => setFilter('all')}
                className="mt-4"
              >
                Show All Projects
              </Button>
            </div>
          )}

          {/* CTA Section */}
          <div className="text-center space-y-6 pt-12 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-900 dark:to-purple-900/20 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Interested in working together?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I'm always excited to take on new challenges and collaborate on innovative projects.
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <a href="/contact">
                Let's Talk
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;