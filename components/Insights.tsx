import React from 'react';
import { ArrowRightIcon } from './icons';

interface Insight {
  imageSrc: string;
  category: string;
  title: string;
  excerpt: string;
}

const insights: Insight[] = [
  {
    imageSrc: 'https://picsum.photos/seed/autosar/600/400',
    category: 'Software Architecture',
    title: 'The Rise of AUTOSAR Adaptive in Modern Vehicles',
    excerpt: 'Explore how the AUTOSAR Adaptive Platform is revolutionizing in-vehicle high-performance computing and enabling features like autonomous driving.',
  },
  {
    imageSrc: 'https://picsum.photos/seed/iso26262/600/400',
    category: 'Functional Safety',
    title: 'Navigating ISO 26262: A Guide for Agile Teams',
    excerpt: 'Functional safety is non-negotiable. Learn how agile teams can efficiently integrate ISO 26262 compliance into their development workflows.',
  },
  {
    imageSrc: 'https://picsum.photos/seed/cicd/600/400',
    category: 'DevOps & Automation',
    title: 'Why CI/CD is a Game-Changer for Automotive Software',
    excerpt: 'Continuous Integration and Deployment are not just for web apps. Discover the massive benefits of a robust CI/CD pipeline in the automotive world.',
  },
];

const InsightCard: React.FC<{ insight: Insight; index: number }> = ({ insight, index }) => (
  <div 
    className="bg-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-border dark:border-dark-border group transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1 animate-fade-in-up"
    style={{ animationDelay: `${index * 100}ms` }}
  >
    <div className="overflow-hidden">
        <img src={insight.imageSrc} alt={insight.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>
    <div className="p-6">
      <p className="text-sm font-semibold text-primary mb-2">{insight.category}</p>
      <h3 className="text-xl font-bold text-text-primary dark:text-dark-text-primary mb-3">{insight.title}</h3>
      <p className="text-text-secondary dark:text-dark-text-secondary mb-4 text-sm">{insight.excerpt}</p>
      <a href="#" className="font-semibold text-primary hover:text-primary-hover transition-colors duration-300 flex items-center gap-2">
        Read More <ArrowRightIcon className="w-4 h-4" />
      </a>
    </div>
  </div>
);

const Insights: React.FC = () => {
  return (
    <section id="insights" className="py-20 md:py-32 bg-background dark:bg-dark-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary">Automotive Tech Insights</h2>
          <p className="text-lg text-text-secondary dark:text-dark-text-secondary mt-4 max-w-3xl mx-auto">Stay ahead of the curve with our latest articles, analysis, and thoughts on the future of mobility.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <InsightCard key={index} insight={insight} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
