import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
           style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
      </div>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal/80 to-transparent"></div>

      <div className="relative z-20 p-4 max-w-4xl animate-fadeInUp">
        <h1 className="text-5xl md:text-7xl font-bold text-off-white leading-tight mb-4 font-heading">
          VyomGarud
        </h1>
        <p className="text-xl md:text-2xl text-off-white/90 mb-8 max-w-2xl mx-auto font-body">
          Precision Engineering for Unmatched Aerial Autonomy.
        </p>
        <button className="bg-vyom-orange hover:bg-orange-600 text-charcoal font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg">
          Explore Our Systems
        </button>
      </div>
    </section>
  );
};

export default Hero;
