import React from 'react';
import './Service.css';  // Importing the CSS styles for the components
import Nav2 from './Nav2';

const Service = () => {
  const services = [
    {
      id: 1,
      title: 'Job posting services',
      description:
        'Jobboard Finder allows recruiters to post a job through our job board search engine and HR Marketplace. You can write your advert and pay online in 4 easy steps. You can book a job slot online on more than 500 job sites.',
      image: 'tele.png',
    },
    {
      id: 2,
      title: 'Request for HR proposal',
      description:
        'Jobboard Finder allows recruiters to request a quotation for each job board listed in our directory. This service is only available for recruiters, recruitment agencies, and enterprises for their international recruitment needs.',
      image: 'icon.jpg',
    },
    {
      id: 3,
      title: 'Media Buying and Optimization',
      description:
        'We work with you to capitalize on the exposure and success of your adverts, ensuring you get the best value for money with your selected media leading to the outcomes you need in terms of both applicants and recruitments.',
      image: 'tool.png',
    },
  ];

  return (
    <>
    <Nav2></Nav2>
    <section className="services-section">
      <h2>Our Recruitment Services</h2>
      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#" className="btn">Discover more</a>
          </div>
        ))}
      </div>
    </section>
    </>
  );
};

const TopCompanies = () => {
  const companies = [
    {
      name: "Google",
      logo: "google.png",
      industry: "Technology",
      description: "Google is a global leader in internet services and products, specializing in online advertising, cloud computing, and AI."
    },
    {
      name: "Amazon",
      logo: "amazon.png",
      industry: "E-commerce",
      description: "Amazon is one of the largest online marketplaces, offering a wide range of products and services including cloud computing and AI."
    },
    {
      name: "Microsoft",
      logo: "microsoft.png",
      industry: "Software",
      description: "Microsoft is a global leader in software, known for products like Windows, Office, and Azure cloud services."
    },
    {
      name: "Apple",
      logo: "apple.png",
      industry: "Consumer Electronics",
      description: "Apple is renowned for its innovative consumer electronics like the iPhone, MacBook, and other premium technology products."
    },
    {
      name: "Tesla",
      logo: "telsa.png",
      industry: "Automotive",
      description: "Tesla specializes in electric vehicles and renewable energy, leading the market with its innovative technologies."
    }
  ];

  return (
    <section className="top-companies">
      <h2>Top Companies to Work For</h2>
      <div className="companies-grid">
        {companies.map((company, index) => (
          <div className="company-card" key={index}>
            <img src={company.logo} alt={company.name} className="company-logo" />
            <h3>{company.name}</h3>
            <p><strong>Industry:</strong> {company.industry}</p>
            <p>{company.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Renamed from Service to MainContent to avoid conflict
const MainContent = () => {
  return (
    <div>
      <Service />        {/* Recruitment Services Section */}
      <TopCompanies />   {/* Top Companies Section */}
    </div>
  );
};

export default MainContent;