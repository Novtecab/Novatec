
import React, { useState, useEffect, useMemo } from 'react';
import ProjectModal from './ProjectModal';
import { XMarkIcon, Cog6ToothIcon, CheckBadgeIcon } from './icons';

interface Project {
  imageSrc: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  technologies: string[];
  clientImpact: string;
  testimonial: {
    quote: string;
    author: string;
  };
}

const projectData: Project[] = [
  {
    imageSrc: 'https://picsum.photos/seed/ecommerce-fashion/600/400',
    category: 'Web Development',
    title: 'eCommerce Platform for a Fashion Brand',
    description: 'Developed a scalable eCommerce platform with a custom CMS, resulting in a 40% increase in online sales and improved customer engagement.',
    tags: ['eCommerce', 'Fashion', 'CMS', 'React'],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Stripe', 'Redux'],
    clientImpact: 'Delivered a high-performance eCommerce solution that boosted online sales by 40% within the first six months and streamlined content management for the marketing team.',
    testimonial: {
      quote: "Novatec delivered beyond our expectations. The new platform is fast, beautiful, and our sales have skyrocketed. A true partner.",
      author: "CEO, Fashion Brand"
    }
  },
  {
    imageSrc: 'https://picsum.photos/seed/mobile-banking/600/400',
    category: 'Mobile Development',
    title: 'Secure Mobile Banking App',
    description: 'Built a secure and user-friendly mobile banking app for iOS and Android with biometric authentication, real-time transaction notifications, and personal finance management tools.',
    tags: ['FinTech', 'Mobile', 'Security', 'iOS', 'Android'],
    technologies: ['Swift', 'Kotlin', 'Firebase', 'Stripe API', 'MVVM', 'Biometric Auth'],
    clientImpact: 'Launched a 5-star rated mobile app that increased user engagement by 60% and provided customers with a secure, convenient way to manage their finances on the go.',
    testimonial: {
      quote: "The security and user experience are top-notch. Our customers love the new app, and we've seen a massive increase in mobile engagement.",
      author: "Head of Digital, Regional Bank"
    }
  },
  {
    imageSrc: 'https://picsum.photos/seed/healthcare-dashboard/600/400',
    category: 'Data Science & AI',
    title: 'Healthcare Data Analytics Dashboard',
    description: 'Created a HIPAA-compliant data analytics dashboard for a healthcare provider to visualize patient data, track key performance indicators, and improve clinical outcomes.',
    tags: ['Data Analytics', 'Dashboard', 'Healthcare'],
    technologies: ['Angular', 'Python (Flask)', 'D3.js', 'Google Cloud Platform (GCP)', 'BigQuery'],
    clientImpact: 'Empowered clinicians with actionable insights, leading to a 15% improvement in patient outcomes and optimizing resource allocation across departments.',
    testimonial: {
      quote: "The insights we've gained are invaluable. The dashboard is intuitive and has directly contributed to better patient care.",
      author: "Chief Medical Officer, Health System"
    }
  },
  {
    imageSrc: 'https://picsum.photos/seed/data-pipeline/600/400',
    category: 'Data Science & AI',
    title: 'Real-time Data Pipeline for Fleet Telemetry',
    description: 'Engineered a high-throughput, low-latency data pipeline to process telemetry data from a fleet of over 50,000 vehicles, enabling real-time analytics and predictive maintenance.',
    tags: ['Big Data', 'ETL', 'Data Pipeline', 'AWS', 'Automotive'],
    technologies: ['Apache Kafka', 'Spark Streaming', 'AWS S3', 'Redshift', 'Databricks', 'Python'],
    clientImpact: 'Reduced vehicle downtime by 25% through predictive maintenance alerts and provided the business intelligence team with real-time fleet performance dashboards.',
    testimonial: {
      quote: "The real-time data pipeline is a game-changer. Predictive maintenance has saved us millions in operational costs.",
      author: "VP of Operations, Logistics Co."
    }
  },
  {
    imageSrc: 'https://picsum.photos/seed/computer-vision/600/400',
    category: 'Data Science & AI',
    title: 'AI-Powered Driver Monitoring System',
    description: 'Developed an embedded computer vision system using edge AI to monitor driver drowsiness and distraction, enhancing vehicle safety features.',
    tags: ['Computer Vision', 'AI', 'Edge AI', 'Safety'],
    technologies: ['Python', 'TensorFlow Lite', 'OpenCV', 'NVIDIA Jetson', 'C++'],
    clientImpact: 'Achieved a 95% accuracy rate in detecting driver distraction, contributing to a higher safety rating for the client\'s new vehicle line.',
    testimonial: {
      quote: "Their expertise in edge AI is incredible. The system is highly accurate and a critical component of our new safety suite.",
      author: "Lead Safety Engineer, Auto Manufacturer"
    }
  },
  {
    imageSrc: 'https://picsum.photos/seed/5g-v2x/600/400',
    category: 'Connectivity & IoT',
    title: '5G V2X Communication Proof-of-Concept',
    description: 'Designed and implemented a V2X (Vehicle-to-Everything) communication system leveraging 5G technology to enable ultra-low-latency safety alerts between vehicles and infrastructure.',
    tags: ['5G', 'V2X', 'IoT', 'Smart City'],
    technologies: ['C-V2X', '5G NR', 'MQTT', 'Edge Computing', 'Kubernetes'],
    clientImpact: 'Successfully demonstrated a 99.9% reliability rate for critical safety messages in a controlled test environment, paving the way for next-generation autonomous driving features.',
    testimonial: {
      quote: "Novatec's proof-of-concept was flawless. Their work has accelerated our autonomous vehicle program by years.",
      author: "Director of R&D, Tier 1 Supplier"
    }
  },
  {
    imageSrc: 'https://picsum.photos/seed/3d-configurator/600/400',
    category: 'Digital Experience',
    title: 'Interactive 3D Car Configurator',
    description: 'Built a web-based, real-time 3D vehicle configurator, allowing customers to customize every aspect of their car, from paint color to interior finishes, dramatically improving online engagement.',
    tags: ['3D', 'WebGL', 'eCommerce', 'Marketing'],
    technologies: ['Three.js', 'React', 'WebGL', 'Blender', 'Node.js'],
    clientImpact: 'Increased average user session time on the website by 300% and generated a 20% increase in qualified sales leads originating from the configurator.',
    testimonial: {
      quote: "The 3D configurator is the most engaging tool on our website. It has completely transformed our online sales process.",
      author: "Head of Marketing, Luxury Car Brand"
    }
  }
];

const categories = ['All', 'Web Development', 'Mobile Development', 'Data Science & AI', 'Connectivity & IoT', 'Digital Experience'];


const ProjectCard: React.FC<{ project: Project; index: number; onClick: () => void; }> = ({ project, index, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-lg animate-fade-in-up text-left w-full h-full block transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:shadow-primary/20 will-change-transform"
      style={{ animationDelay: `${index * 100}ms` }}
      aria-label={`View details for ${project.title}`}
    >
      <img src={project.imageSrc} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 w-full">
        <p className="text-sm font-semibold text-primary mb-1">{project.category}</p>
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <div className="opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
          <div className="flex flex-wrap gap-2 mb-2">
              {project.tags.map((tag) => (
              <span key={tag} className="text-xs font-semibold bg-white/10 text-gray-200 px-2 py-1 rounded-full backdrop-blur-sm">
                  {tag}
              </span>
              ))}
          </div>
          <p className="text-gray-300 text-sm max-w-xs">{project.description}</p>
          <div className="mt-4 pt-3 border-t border-white/20">
            <p className="text-sm italic text-gray-200">"{project.testimonial.quote}"</p>
            <p className="text-xs font-semibold text-gray-300 mt-2 text-right">- {project.testimonial.author}</p>
          </div>
        </div>
      </div>
    </button>
  );
};

const ProjectSkeletonCard: React.FC<{ index: number }> = ({ index }) => (
    <div 
      className="relative overflow-hidden rounded-lg animate-fade-in-up bg-surface dark:bg-dark-surface border border-border dark:border-dark-border"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="animate-pulse">
        <div className="w-full bg-gray-300 dark:bg-gray-700" style={{aspectRatio: '3/2'}}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 w-full">
          <div className="bg-gray-400 dark:bg-gray-600 h-4 w-24 rounded mb-2"></div>
          <div className="bg-gray-500 dark:bg-gray-500 h-6 w-2/3 rounded"></div>
        </div>
      </div>
    </div>
);
  

const Projects: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTags, setActiveTags] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);

  const availableTags = useMemo(() => {
    if (isLoading) return ['All Tags'];

    const relevantProjects = projectData.filter(
      p => activeCategory === 'All' || p.category === activeCategory
    );
    
    const allTags = relevantProjects.flatMap(p => p.tags);
    const uniqueTags = [...new Set(allTags)].sort();

    return ['All Tags', ...uniqueTags];
  }, [activeCategory, isLoading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilteredProjects(projectData);
      setIsLoading(false);
    }, 1800); // Simulate loading

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const timer = setTimeout(() => {
      const lowercasedQuery = searchQuery.toLowerCase();

      const newFilteredProjects = projectData.filter(project => {
        // Search query filter
        const searchMatch = lowercasedQuery === '' ||
          project.title.toLowerCase().includes(lowercasedQuery) ||
          project.description.toLowerCase().includes(lowercasedQuery);
        if (!searchMatch) {
            return false;
        }

        // Category filter
        const categoryMatch = activeCategory === 'All' || project.category === activeCategory;
        if (!categoryMatch) {
          return false;
        }

        // Tag filter: project must have ALL active tags.
        if (activeTags.size > 0) {
          const projectTagsSet = new Set(project.tags);
          for (const tag of activeTags) {
            if (!projectTagsSet.has(tag)) {
              return false;
            }
          }
        }
        
        return true;
      });

      setFilteredProjects(newFilteredProjects);
      setAnimationKey(prevKey => prevKey + 1); // Update key to trigger re-animation
      
    }, 300); // Debounce filtering

    return () => clearTimeout(timer);
  }, [activeCategory, activeTags, searchQuery, isLoading]);


  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    setActiveCategory(category);
    setActiveTags(new Set()); // Reset tag filter when category changes for a cleaner UX.
  };

  const handleTagChange = (tag: string) => {
    if (tag === 'All Tags') {
      setActiveTags(new Set());
      return;
    }
    
    // Using a Set for activeTags makes adding/removing tags more efficient.
    setActiveTags(prevTags => {
      const newTags = new Set(prevTags);
      if (newTags.has(tag)) {
        newTags.delete(tag);
      } else {
        newTags.add(tag);
      }
      return newTags;
    });
  };

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Delay clearing data to allow for fade-out animation
    setTimeout(() => {
        setSelectedProject(null);
    }, 300);
  };

  return (
    <>
      <section id="projects" className="py-20 md:py-32 bg-surface dark:bg-dark-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary">Projects We're Proud Of</h2>
            <p className="text-lg text-text-secondary dark:text-dark-text-secondary mt-4 max-w-2xl mx-auto">We partner with industry leaders to deliver cutting-edge software solutions.</p>
          </div>
          
          {/* Search Bar */}
          <div className="mb-12 max-w-2xl mx-auto">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-text-secondary dark:text-dark-text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="http://www.w3.org/2000/svg" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search by title or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-background dark:bg-dark-background border border-border dark:border-dark-border rounded-full py-3 pl-12 pr-4 text-text-primary dark:text-dark-text-primary focus:ring-2 focus:ring-primary focus:border-primary transition-shadow duration-300"
                    aria-label="Search projects"
                />
            </div>
          </div>

          {/* Tag Filters */}
          <div className="flex justify-center flex-wrap gap-3 mb-8 items-center">
            {availableTags.map((tag) => {
              const isActive = (tag === 'All Tags' && activeTags.size === 0) || activeTags.has(tag);
              return (
                <button
                  key={tag}
                  onClick={() => handleTagChange(tag)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all duration-300 border ${
                    isActive
                      ? 'bg-primary text-white dark:text-dark-background border-primary font-bold shadow-lg transform scale-105'
                      : 'font-semibold bg-surface dark:bg-dark-surface text-text-secondary dark:text-dark-text-secondary border-border dark:border-dark-border hover:bg-primary/10 hover:border-primary/50'
                  }`}
                >
                  {isActive && tag !== 'All Tags' && <CheckBadgeIcon className="w-3.5 h-3.5" />}
                  <span>{tag}</span>
                </button>
              );
            })}
            {activeTags.size > 0 && (
              <button
                onClick={() => setActiveTags(new Set())}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-red-600 dark:text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-colors duration-300 border border-red-500/20"
                aria-label="Clear all tag filters"
              >
                <XMarkIcon className="w-3 h-3" />
                <span>Clear All</span>
              </button>
            )}
          </div>


          {/* Category Filters */}
          <div className="flex justify-center flex-wrap gap-4 mb-12">
            {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                    <button
                        key={category}
                        onClick={() => handleCategoryChange(category)}
                        className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                        isActive
                            ? 'bg-primary text-white shadow-lg animate-scale-in'
                            : 'bg-background dark:bg-dark-background/50 text-text-secondary dark:text-dark-text-secondary hover:bg-primary/10'
                        }`}
                    >
                        {category}
                    </button>
                );
            })}
          </div>
          
          <div 
            key={animationKey}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {isLoading 
              ? Array.from({ length: 6 }).map((_, index) => <ProjectSkeletonCard key={index} index={index} />)
              : filteredProjects.length > 0
                ? filteredProjects.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} onClick={() => handleOpenModal(project)} />
                  ))
                : (
                    <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-16 bg-background dark:bg-dark-background rounded-lg">
                      <h3 className="text-xl font-bold text-text-primary dark:text-dark-text-primary">No Projects Found</h3>
                      <p className="text-text-secondary dark:text-dark-text-secondary mt-2">Try adjusting your search or filters.</p>
                    </div>
                )
            }
          </div>
        </div>
      </section>
      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </>
  );
};

export default Projects;
