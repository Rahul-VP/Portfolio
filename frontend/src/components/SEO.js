import React from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const SEO = () => {
  const location = useLocation();

  const seoData = {
    '/': {
      title: 'Rahul V P - Software Developer | React & Node.js Specialist',
      description: 'Passionate software developer with 3+ years of experience building scalable web applications. Specializing in React, Node.js, and full-stack development.',
      keywords: 'software developer, react developer, node.js, full stack developer, javascript, web development, rahul vp'
    },
    '/about': {
      title: 'About Rahul V P - Software Developer & Full Stack Engineer',
      description: 'Learn more about Rahul V P, a skilled software developer with expertise in React, Node.js, Python, and MongoDB. Discover my journey and technical skills.',
      keywords: 'about rahul vp, software developer skills, react expert, node.js developer, full stack engineer'
    },
    '/projects': {
      title: 'Projects by Rahul V P - Portfolio & Web Development Work',
      description: 'Explore my portfolio of web development projects including e-commerce platforms, task management apps, and analytics dashboards. Built with React, Node.js, and modern technologies.',
      keywords: 'portfolio projects, web development, react projects, node.js applications, full stack projects'
    },
    '/certificates': {
      title: 'Certifications by Rahul V P - Professional Credentials & Skills',
      description: 'View my professional certifications from AWS, Google Cloud, Microsoft Azure, and other leading technology companies. Validated expertise in cloud computing and web development.',
      keywords: 'professional certifications, aws certified, google cloud, azure, react certification, web development credentials'
    },
    '/contact': {
      title: 'Contact Rahul V P - Hire Software Developer',
      description: 'Get in touch with Rahul V P for software development projects, collaborations, or job opportunities. Available for React, Node.js, and full-stack development work.',
      keywords: 'contact developer, hire software developer, react developer for hire, freelance developer'
    }
  };

  const currentSEO = seoData[location.pathname] || seoData['/'];

  useEffect(() => {
    // Update document title
    document.title = currentSEO.title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = currentSEO.description;

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = currentSEO.keywords;

    // Update Open Graph meta tags
    const ogTags = [
      { property: 'og:title', content: currentSEO.title },
      { property: 'og:description', content: currentSEO.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: window.location.href },
      { property: 'og:image', content: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=1200&h=630&fit=crop&crop=face' },
      { property: 'og:site_name', content: 'Rahul V P - Software Developer' }
    ];

    ogTags.forEach(tag => {
      let metaTag = document.querySelector(`meta[property="${tag.property}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute('property', tag.property);
        document.head.appendChild(metaTag);
      }
      metaTag.content = tag.content;
    });

    // Update Twitter Card meta tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: currentSEO.title },
      { name: 'twitter:description', content: currentSEO.description },
      { name: 'twitter:image', content: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=1200&h=630&fit=crop&crop=face' },
      { name: 'twitter:creator', content: '@rahulvp' }
    ];

    twitterTags.forEach(tag => {
      let metaTag = document.querySelector(`meta[name="${tag.name}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.name = tag.name;
        document.head.appendChild(metaTag);
      }
      metaTag.content = tag.content;
    });

    // Update viewport and other essential meta tags
    const essentialTags = [
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'author', content: 'Rahul V P' },
      { name: 'robots', content: 'index, follow' },
      { httpEquiv: 'Content-Type', content: 'text/html; charset=UTF-8' }
    ];

    essentialTags.forEach(tag => {
      const selector = tag.name ? `meta[name="${tag.name}"]` : `meta[http-equiv="${tag.httpEquiv}"]`;
      let metaTag = document.querySelector(selector);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        if (tag.name) {
          metaTag.name = tag.name;
        } else {
          metaTag.setAttribute('http-equiv', tag.httpEquiv);
        }
        document.head.appendChild(metaTag);
      }
      metaTag.content = tag.content;
    });

    // Add canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = window.location.href;

    // Add structured data (JSON-LD)
    let structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.type = 'application/ld+json';
      document.head.appendChild(structuredData);
    }
    
    const jsonLD = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Rahul V P",
      "jobTitle": "Software Developer",
      "description": "Passionate software developer with 3+ years of experience building scalable web applications",
      "url": window.location.origin,
      "sameAs": [
        "https://github.com/rahulvp",
        "https://linkedin.com/in/rahulvp",
        "https://twitter.com/rahulvp"
      ],
      "knowsAbout": [
        "React",
        "Node.js",
        "JavaScript",
        "Python",
        "MongoDB",
        "FastAPI",
        "Web Development",
        "Full Stack Development"
      ],
      "email": "rahul.vp@example.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Mumbai",
        "addressCountry": "India"
      }
    };
    
    structuredData.textContent = JSON.stringify(jsonLD);

  }, [location.pathname, currentSEO]);

  return null;
};

export default SEO;