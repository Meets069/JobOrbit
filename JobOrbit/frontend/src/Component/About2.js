import React from 'react';
import './About2.css'; // Import the CSS for styling
import Nav2 from './Nav2';

const About2 = () => {
  const progressData = [
    { title: 'HR Manager', percentage: 70 },
    { title: 'Talent manager', percentage: 30 },
    { title: 'Corporate recruiters', percentage: 55 },
    { title: 'HR consultants', percentage: 45 },
  ];

  const cardsData = [
    {
      image: 'inclusion_diversity.png', // Replace with actual image path or URL
      title: 'Inclusion and diversity',
      description: 'We celebrate a workplace culture that embraces differences and promotes equality.',
    },
    {
      image: 'growth_opportunity.png', // Replace with actual image path or URL
      title: 'Growth and opportunity',
      description: 'We provide a platform for growth, giving employees the chance to take their career to new heights.',
    },
    {
      image: 'constant_learning.png', // Replace with actual image path or URL
      title: 'Constant learning',
      description: 'Learning never stops here, with opportunities to upskill and grow with every project.',
    },
  ];

  return (
    <>
    <Nav2></Nav2>
    <div className="about1-container">
      {/* Card Section */}
      <div className="cards-section">
        {cardsData.map((card, index) => (
          <div className="card" key={index}>
            <img src={card.image} alt={card.title} className="card-image" />
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div className="progress-container">
        <h2>We Serve All Kinds of Recruiters</h2>
        <p>We stay on top of our industry by being experts in yours. We measure our success by the results we drive for our clients.</p>

        {progressData.map((item, index) => (
          <div className="progress-item" key={index}>
            <div className="progress-label">
              <span>{item.title}</span>
              <span>{item.percentage}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${item.percentage}%` }} // Fixing string interpolation
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default About2;
