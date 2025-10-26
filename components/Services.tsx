
import React, { useState, useEffect } from 'react';
import { CodeBracketIcon, CpuChipIcon, CheckBadgeIcon, DevicePhoneMobileIcon, SwatchIcon, CloudArrowUpIcon, RectangleStackIcon, UserGroupIcon } from './icons';
import { Service, ServicePackage } from '../types';
import { useCart } from '../App';

const serviceData: Service[] = [
  {
    id: 1,
    icon: <CodeBracketIcon className="w-10 h-10 text-primary" />,
    title: 'Web Application Development',
    description: 'We build modern, scalable, and high-performance web applications tailored to your business needs, from dynamic user interfaces to robust back-end systems.',
    packages: [
      { name: 'MVP', description: 'Launch your idea quickly.', price: 15000, features: ['1-3 Core Features', 'Responsive UI/UX Design', 'Basic Admin Panel', 'Deployment'] },
      { name: 'Standard', description: 'A complete solution for established businesses.', price: 30000, features: ['All MVP Features', 'Up to 8 Features', 'API Integrations', 'Advanced Security'], isMostPopular: true },
      { name: 'Enterprise', description: 'Full-scale platform for large operations.', price: 60000, features: ['All Standard Features', 'Microservices Architecture', 'CI/CD Pipeline', 'Dedicated Support'] },
    ]
  },
  {
    id: 2,
    icon: <DevicePhoneMobileIcon className="w-10 h-10 text-primary" />,
    title: 'Mobile Application Development',
    description: 'Creating beautiful, intuitive, and high-performing native mobile apps for both iOS and Android that delight your users and grow your business.',
    packages: [
        { name: 'MVP', description: 'A single-platform app to test the market.', price: 20000, features: ['iOS or Android App', 'Core Feature Set', 'UI/UX Prototyping', 'App Store Submission'] },
        { name: 'Standard', description: 'Cross-platform app with more features.', price: 45000, features: ['All MVP Features', 'iOS & Android Apps', 'Push Notifications', 'Analytics Integration'], isMostPopular: true },
        { name: 'Enterprise', description: 'Complex app with backend integration.', price: 80000, features: ['All Standard Features', 'Custom Backend & APIs', 'Offline Capabilities', 'Premium Support'] },
    ]
  },
  {
    id: 3,
    icon: <SwatchIcon className="w-10 h-10 text-primary" />,
    title: 'UI/UX Design',
    description: 'We craft user-centric and visually stunning designs that enhance usability, improve user experience, and create a strong brand identity for your digital products.',
    packages: [
        { name: 'Essentials', description: 'Wireframes and a basic style guide.', price: 5000, features: ['User Flow Mapping', 'Low-fidelity Wireframes', 'Basic Style Guide'] },
        { name: 'Professional', description: 'High-fidelity mockups and interactive prototypes.', price: 12000, features: ['All Essentials Features', 'High-fidelity Mockups', 'Interactive Prototypes', 'Design System Lite'], isMostPopular: true },
        { name: 'Complete', description: 'Full design system and branding.', price: 25000, features: ['All Professional Features', 'Comprehensive Design System', 'User Testing Sessions', 'Full Brand Guidelines'] },
    ]
  },
  {
    id: 4,
    icon: <CloudArrowUpIcon className="w-10 h-10 text-primary" />,
    title: 'Cloud & DevOps',
    description: 'Leverage the power of the cloud with our DevOps expertise. We help you build, deploy, and scale applications efficiently and securely on platforms like AWS, and Google Cloud.',
    packages: [
        { name: 'Lift & Shift', description: 'Basic migration of one application.', price: 8000, features: ['Cloud Infrastructure Setup', 'Single App Migration', 'Basic Monitoring'] },
        { name: 'CI/CD', description: 'Automate your build and deployment pipeline.', price: 18000, features: ['All Lift & Shift Features', 'Automated CI/CD Pipeline', 'Infrastructure as Code (IaC)', 'Security Hardening'], isMostPopular: true },
        { name: 'Cloud Native', description: 'Full cloud-native architecture.', price: 35000, features: ['All CI/CD Features', 'Containerization (Docker/K8s)', 'Serverless Architecture', 'Advanced Observability'] },
    ]
  },
   {
    id: 5,
    icon: <CheckBadgeIcon className="w-10 h-10 text-primary" />,
    title: 'Quality Assurance',
    description: 'Ensuring your software is bug-free, reliable, and performs flawlessly. We offer comprehensive manual and automated testing services to guarantee product quality.',
    packages: [
        { name: 'Manual', description: 'Thorough manual testing for one platform.', price: 4000, features: ['Test Plan Creation', 'Manual Test Execution', 'Detailed Bug Reports'] },
        { name: 'Automation', description: 'Automated test suite for core features.', price: 10000, features: ['All Manual Features', 'Test Automation Framework', 'Regression Test Suite', 'CI Integration'], isMostPopular: true },
        { name: 'Performance', description: 'In-depth performance and load testing.', price: 20000, features: ['All Automation Features', 'Load & Stress Testing', 'Performance Bottleneck Analysis', 'Scalability Assessment'] },
    ]
  },
  {
    id: 6,
    icon: <CpuChipIcon className="w-10 h-10 text-primary" />,
    title: 'Data Science & AI Solutions',
    description: 'Unlock the potential of your data with our custom AI, Machine Learning, and Big Data solutions, from predictive analytics to large-scale data processing.',
    packages: [
        { name: 'Predictive Analytics', description: 'Build a custom ML model for a specific task.', price: 25000, features: ['Custom Model Development', 'Model Training & Validation', 'Performance Metrics', 'API for Predictions'] },
        { name: 'Big Data Pipeline', description: 'Design and implement a scalable data pipeline.', price: 40000, features: ['ETL/ELT Process Design', 'Cloud Data Warehouse Setup', 'Batch & Stream Processing', 'Data Governance'], isMostPopular: true },
        { name: 'Computer Vision', description: 'Deploy an advanced computer vision solution.', price: 75000, features: ['Object Detection/Segmentation', 'Real-time Video Analysis', 'Edge Device Deployment', 'Model Optimization'] },
    ]
  },
  {
    id: 7,
    icon: <RectangleStackIcon className="w-10 h-10 text-primary" />,
    title: 'Next-Gen Connectivity & IoT',
    description: 'Engineer the future of connected vehicles with our expertise in 5G/6G, V2X communication, and large-scale IoT fleet management.',
    packages: [
        { name: 'IoT Platform', description: 'Basic IoT device management platform.', price: 30000, features: ['Device Onboarding & Management', 'Real-time Data Ingestion', 'Telemetry Dashboard', 'Basic Alerting'] },
        { name: 'V2X Simulation', description: 'Simulate and test V2X communication scenarios.', price: 55000, features: ['Scenario Modeling', 'Latency & Reliability Testing', 'Security Analysis', 'Performance Reporting'], isMostPopular: true },
        { name: '5G Edge Computing', description: 'Deploy low-latency apps on 5G edge nodes.', price: 90000, features: ['Edge Infrastructure Setup', 'Application Containerization', 'Real-time Data Processing', 'Network Slicing Strategy'] },
    ]
  },
  {
    id: 8,
    icon: <UserGroupIcon className="w-10 h-10 text-primary" />,
    title: 'Digital Experience Platforms',
    description: 'Create immersive digital marketing and sales experiences using AI, live video, and interactive technologies to captivate customers.',
    packages: [
        { name: 'AI Marketing', description: 'Automate and personalize marketing efforts.', price: 20000, features: ['Predictive Lead Scoring', 'Customer Segmentation', 'Personalized Content Delivery', 'Analytics Dashboard'] },
        { name: 'Live Commerce', description: 'Integrate live video streaming into your sales platform.', price: 40000, features: ['Real-time Video Plugin', 'Interactive Chat & Polls', 'Direct "Add to Cart" Feature', 'Post-stream Analytics'], isMostPopular: true },
        { name: '3D Configurator', description: 'A fully interactive 3D vehicle experience.', price: 70000, features: ['High-fidelity 3D Model', 'Real-time Customization', 'WebGL Deployment', 'Sales Funnel Integration'] },
    ]
  },
];

const ServiceCard: React.FC<{ service: Service, index: number }> = ({ service, index }) => {
    const { addToCart, cartItems } = useCart();
    const [selectedPackage, setSelectedPackage] = useState<ServicePackage>(
        service.packages.find(p => p.isMostPopular) || service.packages[0]
    );

    const isAdded = cartItems.some(item => item.cartId === `${service.id}-${selectedPackage.name}`);

    const handleAddToCart = () => {
        addToCart(service, selectedPackage);
    }

    return (
      <div 
        className="bg-surface dark:bg-dark-surface p-8 rounded-lg border border-border dark:border-dark-border transition-all duration-300 animate-fade-in-up flex flex-col relative overflow-hidden"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <div className="mb-6">{service.icon}</div>
        <h3 className="text-2xl font-bold text-text-primary dark:text-dark-text-primary mb-3">{service.title}</h3>
        <p className="text-text-secondary dark:text-dark-text-secondary mb-6">{service.description}</p>
        
        {/* Package Selector */}
        <div className="bg-background dark:bg-dark-background/50 p-1 rounded-full flex items-center gap-1 mb-6">
            {service.packages.map(pack => (
                <button 
                    key={pack.name}
                    onClick={() => setSelectedPackage(pack)}
                    className={`w-full text-center px-3 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 relative ${selectedPackage.name === pack.name ? 'bg-primary text-white dark:text-dark-background shadow-md' : 'text-text-secondary dark:text-dark-text-secondary hover:bg-surface/50 dark:hover:bg-dark-surface/50'}`}
                >
                    {pack.name}
                    {pack.isMostPopular && (
                        <span className="absolute -top-2 right-2 text-xs bg-yellow-400 text-yellow-900 font-bold px-2 py-0.5 rounded-full transform rotate-12">POPULAR</span>
                    )}
                </button>
            ))}
        </div>
        
        <div className="flex-grow">
            <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-4">{selectedPackage.description}</p>
            <ul className="space-y-2 mb-8">
                {selectedPackage.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                        <CheckBadgeIcon className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-text-primary dark:text-dark-text-primary">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="flex justify-between items-center mt-auto pt-6 border-t border-border dark:border-dark-border">
            <span className="text-3xl font-bold text-primary">${selectedPackage.price.toLocaleString()}</span>
            <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 w-36 text-center ${
                    isAdded 
                        ? 'bg-green-600 text-white cursor-not-allowed' 
                        : 'bg-primary text-white dark:text-dark-background hover:bg-primary-hover transform hover:scale-105'
                }`}
            >
                {isAdded ? 'Added ✓' : 'Add to Cart'}
            </button>
        </div>
      </div>
    );
};

const ServiceSkeletonCard: React.FC<{ index: number }> = ({ index }) => (
    <div 
      className="bg-surface dark:bg-dark-surface p-8 rounded-lg border border-border dark:border-dark-border animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="animate-pulse">
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-lg mb-6"></div>
        <div className="h-6 bg-gray-400 dark:bg-gray-600 rounded w-3/4 mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
        </div>
      </div>
    </div>
  );

const Services: React.FC = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [isLoading, setIsLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => {
        setServices(serviceData);
        setIsLoading(false);
      }, 1200); // Simulate loading
  
      return () => clearTimeout(timer);
    }, []);

  return (
    <section id="services" className="py-20 md:py-32 bg-background dark:bg-dark-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary">Our Services</h2>
          <p className="text-lg text-text-secondary dark:text-dark-text-secondary mt-4 max-w-3xl mx-auto">We provide end-to-end software solutions to modernize your business and accelerate growth.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => <ServiceSkeletonCard key={index} index={index} />)
            : services.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
