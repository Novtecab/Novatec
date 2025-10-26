import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background dark:bg-dark-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary mb-6">Driving Automotive Innovation</h2>
            <p className="text-text-secondary dark:text-dark-text-secondary text-lg mb-4">
              Founded on a passion for technology and the future of mobility, Novatec is your dedicated partner in navigating the complexities of the automotive industry. We thrive on solving complex challenges and are dedicated to being a trusted partner in your success.
            </p>
            <p className="text-text-secondary dark:text-dark-text-secondary text-lg mb-8">
              Our core values are collaboration, expertise, and a relentless drive for quality. We believe the best results are achieved in close cooperation with our clients, becoming a seamless extension of your team.
            </p>
            <a href="#contact" className="bg-primary text-white dark:text-dark-background font-semibold px-8 py-3 rounded-md hover:bg-primary-hover transition-colors duration-300">
              Get in Touch
            </a>
          </div>
          <div className="order-1 lg:order-2">
            <img src="https://picsum.photos/seed/autoteam/800/600" alt="Novatec Team collaborating" className="rounded-lg shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;