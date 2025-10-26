import React, { useEffect, useCallback } from 'react';
import { XMarkIcon, Cog6ToothIcon, CheckBadgeIcon, InformationCircleIcon, ChatBubbleLeftRightIcon } from './icons';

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

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, project }) => {

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in-up"
      style={{ animationDuration: '0.3s' }}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div 
        className="bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        {/* Header */}
        <header className="flex items-center justify-between p-6 border-b border-border dark:border-dark-border flex-shrink-0">
          <h2 id="project-modal-title" className="text-2xl font-bold text-text-primary dark:text-dark-text-primary">
            {project.title}
          </h2>
          <button
            onClick={handleClose}
            className="text-text-secondary dark:text-dark-text-secondary hover:text-primary dark:hover:text-primary transition-colors"
            aria-label="Close modal"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </header>

        {/* Content */}
        <div className="p-8 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side: Image and details */}
            <div className="animate-fade-in-up" style={{ animationDelay: '100ms', animationDuration: '500ms' }}>
              <img src={project.imageSrc} alt={project.title} className="rounded-lg w-full object-cover mb-6" />
              <p className="text-sm font-semibold text-primary mb-2">{project.category}</p>
              <p className="text-text-secondary dark:text-dark-text-secondary">{project.description}</p>
            </div>
            
            {/* Right side: Tech and Impact */}
            <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '200ms', animationDuration: '500ms' }}>
               <div>
                <h4 className="flex items-center gap-3 text-xl font-bold text-text-primary dark:text-dark-text-primary mb-4">
                    <InformationCircleIcon className="w-6 h-6 text-primary" />
                    Project Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="bg-primary/10 text-primary-hover dark:text-primary text-sm font-medium px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="flex items-center gap-3 text-xl font-bold text-text-primary dark:text-dark-text-primary mb-4">
                    <Cog6ToothIcon className="w-6 h-6 text-primary" />
                    Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-background dark:bg-dark-background/50 text-text-secondary dark:text-dark-text-secondary text-sm font-medium px-3 py-1 rounded-full border border-border dark:border-dark-border">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="flex items-center gap-3 text-xl font-bold text-text-primary dark:text-dark-text-primary mb-4">
                    <CheckBadgeIcon className="w-6 h-6 text-primary" />
                    Client Impact
                </h4>
                <p className="text-text-secondary dark:text-dark-text-secondary bg-background dark:bg-dark-background/50 p-4 rounded-lg border-l-4 border-primary">
                    {project.clientImpact}
                </p>
              </div>
              {project.testimonial && (
                <div>
                    <h4 className="flex items-center gap-3 text-xl font-bold text-text-primary dark:text-dark-text-primary mb-4">
                        <ChatBubbleLeftRightIcon className="w-6 h-6 text-primary" /> 
                        What They Said
                    </h4>
                    <div className="text-text-secondary dark:text-dark-text-secondary bg-background dark:bg-dark-background/50 p-4 rounded-lg border-l-4 border-primary">
                        <p className="italic">"{project.testimonial.quote}"</p>
                        <p className="font-semibold text-right mt-2 text-text-primary dark:text-dark-text-primary">- {project.testimonial.author}</p>
                    </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
