import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-4 md:px-12 bg-gray-900 text-off-white">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold mb-8 text-vyom-orange font-heading animate-fadeIn">
          Contact Us
        </h2>
        <p className="text-lg mb-8 text-off-white/90 animate-fadeInUp delay-100">
          Interested in our cutting-edge UAV systems? Reach out to us for a consultation or more information.
        </p>
        <form className="space-y-6 animate-fadeInUp delay-200">
          <div>
            <input type="text" placeholder="Your Name" className="w-full p-4 bg-charcoal border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-vyom-orange text-off-white" />
          </div>
          <div>
            <input type="email" placeholder="Your Email" className="w-full p-4 bg-charcoal border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-vyom-orange text-off-white" />
          </div>
          <div>
            <textarea placeholder="Your Message" rows={5} className="w-full p-4 bg-charcoal border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-vyom-orange text-off-white"></textarea>
          </div>
          <button type="submit" className="w-full bg-vyom-orange hover:bg-orange-600 text-charcoal font-bold py-4 px-8 rounded-md text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal py-8 px-4 md:px-12 text-center text-off-white/70 border-t border-gray-800">
      <div className="container mx-auto">
        <p className="mb-4">&copy; {new Date().getFullYear()} VyomGarud. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="hover:text-vyom-orange transition duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-vyom-orange transition duration-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export { Contact, Footer };
