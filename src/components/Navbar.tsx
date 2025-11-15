import Link from 'next/link';
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-6 px-4 md:px-12">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/"
           className="text-2xl font-bold text-off-white font-heading tracking-wide"
           >
           VyomGarud
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
