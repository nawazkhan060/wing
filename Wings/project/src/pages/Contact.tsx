import React from 'react';
import Footer from '../components/Footer';
import Contact from '../components/Contact';
import Header from '../components/Header';

const ContactPage = () => {
  return (
    <main className="bg-black text-white min-h-screen">
      <Header />
      <div className="h-16" />
      <Contact />
      <Footer />
    </main>
  );
};

export default ContactPage;


