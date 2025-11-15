import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 md:px-12 bg-charcoal text-off-white">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold mb-8 text-vyom-orange font-heading animate-fadeIn">
          About VyomGarud
        </h2>
        <p className="text-lg leading-relaxed mb-6 animate-fadeInUp delay-100">
          VyomGarud is at the forefront of advanced unmanned aerial systems,
          delivering military-grade solutions designed for unparalleled reliability,
          precision, and autonomous capabilities.
        </p>
      </div>
    </section>
  );
};

export default About;
