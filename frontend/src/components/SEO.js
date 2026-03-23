import React, { useEffect } from 'react';

const SEO = () => {
  const seoData = {
    title: 'Rahul V P - Software Developer | React & Node.js Specialist',
    description: 'Passionate software developer with 3+ years of experience building scalable web applications. Specializing in React, Node.js, and full-stack development.',
    keywords: 'software developer, react developer, node.js, full stack developer, javascript, web development, rahul vp, portfolio'
  };

  useEffect(() => {
    // Update document title
    document.title = seoData.title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = seoData.description;

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = seoData.keywords;

    // Update Open Graph meta tags
    const ogTags = [
      { property: 'og:title', content: seoData.title },
      { property: 'og:description', content: seoData.description },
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
      { name: 'twitter:title', content: seoData.title },
      { name: 'twitter:description', content: seoData.description },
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
        "https://github.com/Rahul-VP",
        "https://www.linkedin.com/in/vprahul/",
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
      "email": "rahulpoojary082003@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Karnataka",
        "addressCountry": "India"
      }
    };
    
    structuredData.textContent = JSON.stringify(jsonLD);

  }, []);

  return null;
};

export default SEO;