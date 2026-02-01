
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-8 font-mono text-slate-800">
      <div className="max-w-2xl w-full">
        <h2 className="text-xl md:text-2xl font-light tracking-[0.2em] mb-8">ABOUT LANDET LABS</h2>
        <div className="space-y-4 text-xs md:text-sm text-slate-600 font-light leading-relaxed">
          <p>
            Landet Labs is a conceptual design studio exploring the intersection of minimalism and immersive digital experiences. We believe in creating clean, intentional virtual spaces that evoke a sense of calm and focus. Our work is heavily inspired by Nordic functionalism and the serene beauty of natural landscapes.
          </p>
          <p>
            This demonstration showcases our approach, utilizing technologies like React Three Fiber to build interactive, web-based 3D environments. Each project is a study in light, form, and user interaction, designed to be both aesthetically pleasing and performant on the web.
          </p>
           <p>
            Project 'Forest to Bay / 01' is an exploration of a procedurally generated wilderness, inviting users on a linear journey from a dense, stylized forest to the quiet solitude of a coastal bay.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;