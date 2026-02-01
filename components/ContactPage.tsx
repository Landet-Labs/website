
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-8 font-mono text-slate-800">
      <div className="max-w-2xl w-full">
        <h2 className="text-xl md:text-2xl font-light tracking-[0.2em] mb-8">GET IN TOUCH</h2>
        <div className="space-y-6 text-xs md:text-sm text-slate-600 font-light leading-relaxed">
          <div>
            <h3 className="tracking-[0.2em] text-slate-800 mb-2">EMAIL</h3>
            <a href="mailto:hello@landetlabs.dev" className="hover:text-slate-950 transition-colors">hello@landetlabs.dev</a>
          </div>
          <div>
            <h3 className="tracking-[0.2em] text-slate-800 mb-2">SOCIALS</h3>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-slate-950 transition-colors">Twitter</a>
              <a href="#" className="hover:text-slate-950 transition-colors">Instagram</a>
              <a href="#" className="hover:text-slate-950 transition-colors">LinkedIn</a>
            </div>
          </div>
           <div>
            <p>
              We are currently available for select commissions and collaborations. Please reach out via email for project inquiries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
