import React from 'react';

interface CapabilityCardProps {
  title: string;
  description: string;
  icon: string;
}

const CapabilityCard: React.FC<CapabilityCardProps> = ({ title, description, icon }) => (
  <div className="bg-charcoal p-8 rounded-lg shadow-xl border border-gray-700 hover:border-vyom-orange transition duration-300 ease-in-out transform hover:-translate-y-2 animate-fadeInUp">
    <div className="text-vyom-orange text-5xl mb-4 text-center">{icon}</div>
    <h3 className="text-2xl font-semibold mb-4 text-off-white font-heading text-center">
      {title}
    </h3>
    <p className="text-off-white/80 text-center">{description}</p>
  </div>
);

const Capabilities: React.FC = () => {
  const capabilities = [
    {
      title: 'Advanced Surveillance',
      description: 'High-resolution imaging and real-time data for unmatched situational awareness.',
      icon: '👁️',
    },
    {
      title: 'Autonomous Navigation',
      description: 'AI-powered flight control for complex missions with minimal human intervention.',
      icon: '🧭',
    },
    {
      title: 'Payload Integration',
      description: 'Versatile platforms supporting diverse mission-critical payloads and sensors.',
      icon: '⚙️',
    },
    {
      title: 'Secure Communications',
      description: 'Encrypted links ensuring reliable and protected data transmission.',
      icon: '📡',
    },
  ];

  return (
    <section id="capabilities" className="py-20 px-4 md:px-12 bg-gray-900 text-off-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-vyom-orange font-heading animate-fadeIn">
          Our Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, index) => (
            <CapabilityCard key={index} {...cap} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
