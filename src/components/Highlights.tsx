import React from 'react';

const Highlights: React.FC = () => {
  const features = [
    { title: 'Military-Grade Durability', description: 'Built to withstand extreme conditions.' },
    { title: 'AI-Powered Autonomy', description: 'Intelligent systems for smarter operations.' },
    { title: 'Modular Design', description: 'Adaptable for diverse mission requirements.' },
  ];

  return (
    <section id="highlights" className="py-20 px-4 md:px-12 bg-charcoal text-off-white">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-bold mb-12 text-center text-vyom-orange font-heading animate-fadeIn">
          Key Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 animate-fadeInUp delay-300">
              <h3 className="text-xl font-semibold mb-3 text-off-white font-heading">
                {feature.title}
              </h3>
              <p className="text-off-white/80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
