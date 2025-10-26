import React from 'react';
import { ArrowRightIcon } from './icons';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="absolute inset-0 z-0">
             <img src="https://picsum.photos/seed/tech-automotive/1920/1080" alt="Abstract automotive technology background" className="w-full h-full object-cover"/>
        </div>
        <div className="relative z-20 container mx-auto px-6">
            <h1 
                className="text-4xl md:text-7xl font-black tracking-tighter text-white mb-4 opacity-0 animate-fade-in-up" 
                style={{ animationDelay: '0.2s' }}
            >
                Your Partner in Automotive Technology
            </h1>
            <p 
                className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8 opacity-0 animate-fade-in-up" 
                style={{ animationDelay: '0.5s' }}
            >
                We accelerate the future of mobility by providing expert consultants, building dedicated teams, and delivering cutting-edge software solutions.
            </p>
            <div 
                className="flex justify-center space-x-4 opacity-0 animate-fade-in-up" 
                style={{ animationDelay: '0.8s' }}
            >
                <a href="#services" className="bg-primary text-white dark:text-dark-background font-semibold px-8 py-3 rounded-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105">
                    Our Services
                </a>
                <a href="#contact" className="bg-surface dark:bg-dark-surface text-text-primary dark:text-dark-text-primary font-semibold px-8 py-3 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 flex items-center gap-2">
                    Get in Touch <ArrowRightIcon className="w-5 h-5"/>
                </a>
            </div>
        </div>
    </section>
  );
};

export default Hero;