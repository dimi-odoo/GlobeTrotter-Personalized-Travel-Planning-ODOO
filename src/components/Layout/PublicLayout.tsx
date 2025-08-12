import React from 'react';
import Footer from './Footer';

interface PublicLayoutProps {
  children: React.ReactNode;
}

const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-primary">
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
