import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { ExternalLink, Award, Filter, Star, Play, Pause, Calendar, Shield } from 'lucide-react';

const Certificates = () => {
  const [filter, setFilter] = useState('all');
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [api, setApi] = useState(null);
  const { certificates } = portfolioData;

  const filteredCertificates = filter === 'all' 
    ? certificates 
    : filter === 'featured' 
      ? certificates.filter(c => c.featured)
      : certificates.filter(c => c.issuer.toLowerCase().includes(filter.toLowerCase()));

  const allIssuers = [...new Set(certificates.map(c => c.issuer))];

  // Auto-play functionality
  useEffect(() => {
    if (!api || !isAutoPlay) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000); // Change slide every 5 seconds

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
            <div className="flex justify-center items-center gap-3">
              <Award className="h-8 w-8 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Certifications
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professional certifications that validate my expertise and commitment to continuous learning in technology.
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
              All Certificates
            </Button>
            <Button
              variant={filter === 'featured' ? 'default' : 'outline'}
              onClick={() => setFilter('featured')}
              className="transition-all duration-200 hover:scale-105"
            >
              <Star className="h-4 w-4 mr-2" />
              Featured
            </Button>
            {allIssuers.slice(0, 3).map(issuer => (
              <Button
                key={issuer}
                variant={filter === issuer ? 'default' : 'outline'}
                onClick={() => setFilter(issuer)}
                className="transition-all duration-200 hover:scale-105"
              >
                {issuer}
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
              {filteredCertificates.length} certificates • Auto-loop {isAutoPlay ? 'ON' : 'OFF'}
            </span>
          </div>

          {/* Certificates Carousel */}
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
                {filteredCertificates.map((certificate, index) => (
                  <CarouselItem key={certificate.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-border/50 overflow-hidden h-full">
                      <div className="relative overflow-hidden">
                        <img
                          src={certificate.image}
                          alt={certificate.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {certificate.featured && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          </div>
                        )}
                        
                        {/* Validity Badge */}
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
                            <Shield className="h-3 w-3 mr-1" />
                            {certificate.validUntil === 'Lifetime' ? 'Lifetime' : `Valid until ${certificate.validUntil}`}
                          </Badge>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm"
                            asChild
                          >
                            <a href={certificate.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              View Certificate
                            </a>
                          </Button>
                        </div>
                      </div>

                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                          {certificate.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{certificate.issueDate}</span>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4 flex-1 flex flex-col">
                        <p className="text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                          {certificate.description}
                        </p>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="text-xs">
                              {certificate.issuer}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              ID: {certificate.credentialId}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={certificate.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              View Certificate
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
                
                {/* Duplicate certificates for seamless loop */}
                {filteredCertificates.map((certificate, index) => (
                  <CarouselItem key={`${certificate.id}-duplicate`} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-border/50 overflow-hidden h-full">
                      <div className="relative overflow-hidden">
                        <img
                          src={certificate.image}
                          alt={certificate.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {certificate.featured && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          </div>
                        )}
                        
                        {/* Validity Badge */}
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
                            <Shield className="h-3 w-3 mr-1" />
                            {certificate.validUntil === 'Lifetime' ? 'Lifetime' : `Valid until ${certificate.validUntil}`}
                          </Badge>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 bg-white/90 hover:bg-white text-gray-900 backdrop-blur-sm"
                            asChild
                          >
                            <a href={certificate.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              View Certificate
                            </a>
                          </Button>
                        </div>
                      </div>

                      <CardHeader className="pb-3">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                          {certificate.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{certificate.issueDate}</span>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4 flex-1 flex flex-col">
                        <p className="text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                          {certificate.description}
                        </p>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="text-xs">
                              {certificate.issuer}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              ID: {certificate.credentialId}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                            asChild
                          >
                            <a href={certificate.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              View Certificate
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
          {filteredCertificates.length === 0 && (
            <div className="text-center py-12">
              <Award className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                No certificates found for the selected filter.
              </p>
              <Button
                variant="outline"
                onClick={() => setFilter('all')}
                className="mt-4"
              >
                Show All Certificates
              </Button>
            </div>
          )}

          {/* CTA Section */}
          <div className="text-center space-y-6 pt-12 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-900 dark:to-green-900/20 rounded-3xl p-12">
            <div className="flex justify-center">
              <Award className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Continuous Learning
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I'm committed to staying updated with the latest technologies and industry best practices through continuous learning and certification.
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <a href="/contact">
                Let's Connect
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificates;