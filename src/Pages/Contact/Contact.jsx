import React from 'react';
import DotGrid from '../../DotGrid';
import Connect from './Connect';
import FAQ from './FAQ';
import ContactForm from './ContactForm';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page-wrapper bg-[#030014] min-h-screen"> 
      
      {/* BACKGROUND: Fixed so it stays behind as you scroll */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DotGrid dotSize={4} gap={25} baseColor="#271e37" activeColor="#1C90CE" />
      </div>

      <div className="relative z-10 flex flex-col w-full">
        
        {/* SECTION 1: HERO */}
        <section className="contact-main-hero relative z-10 flex flex-col">
          

          <div className="relative group mb-0">
            <h1 className="contact-main-title">
  Contact Us
</h1>
            {/*<div className="absolute inset-0 blur-[100px] bg-[#5227FF] opacity-45 -z-10 scale-110"></div>*/}
          </div>

          

          <p className="contact-main-description">
  We're here to answer your questions and explore opportunities together
</p>
        </section>

        

        {/* SUB-SECTIONS */}
        <Connect />
        <FAQ />
        
        <div className="pb-12"> 
          <ContactForm />
        </div>

        {/* Bottom Spacer */}
        <div className="h-16 shrink-0"></div>
      </div>
    </div>
  );
}

export default Contact;
