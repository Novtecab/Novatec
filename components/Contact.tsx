import React, { useState, useEffect, useRef } from 'react';

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 } // Trigger when 15% of the section is visible
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="contact" className="py-20 md:py-32 bg-background dark:bg-dark-background overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all ease-out duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary">Get in Touch</h2>
          <p className="text-lg text-text-secondary dark:text-dark-text-secondary mt-4 max-w-2xl mx-auto">Ready to discuss your next project or explore a career with us? Let's connect and build something great together.</p>
        </div>
        <div className="max-w-xl mx-auto">
            <div className={`bg-surface dark:bg-dark-surface p-8 sm:p-12 rounded-lg shadow-xl text-center transition-all ease-out duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                <h3 className="text-3xl font-bold text-text-primary dark:text-dark-text-primary mb-6">Contact Information</h3>
                <div className="space-y-4 text-text-secondary dark:text-dark-text-secondary text-lg">
                <p>
                    <strong>Address:</strong><br/>
                    <span>Novatec AB, Technopolis Kista</span>
                </p>
                <p>
                    <strong>Email:</strong><br/>
                    <a href="mailto:novtec.x.b@gmail.com" className="text-primary hover:underline">novtec.x.b@gmail.com</a>
                </p>
                <p>
                    <strong>Phone:</strong><br/>
                    <a href="tel:+46731442276" className="text-primary hover:underline">+46 731 44 22 76</a>
                </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;