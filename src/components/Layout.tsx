import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-charcoal text-off-white font-body">
      <main>{children}</main>
    </div>
  );
};

export default Layout;
