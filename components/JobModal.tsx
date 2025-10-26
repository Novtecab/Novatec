import React, { useState, useEffect, useCallback } from 'react';
import { Job } from '../types';
import { XMarkIcon, ArrowLeftIcon, ArrowRightIcon, MapPinIcon, BriefcaseIcon, PaperClipIcon, CheckBadgeIcon } from './icons';

interface JobModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: Job[];
}

type ModalView = 'list' | 'details' | 'form';

const JobModal: React.FC<JobModalProps> = ({ isOpen, onClose, jobs }) => {
  const [view, setView] = useState<ModalView>('list');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const handleClose = useCallback(() => {
    setView('list');
    setSelectedJob(null);
    setFormData({ name: '', email: '' });
    setResumeFile(null);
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
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      alert('Please upload your resume.');
      return;
    }
    // Handle form submission logic here
    alert(`Thank you for your application, ${formData.name}! We will review your resume: ${resumeFile.name}.`);
    handleClose(); // Close modal after successful submission
  };

  if (!isOpen) return null;

  const renderContent = () => {
    switch (view) {
      case 'list':
        return (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => {
                  setSelectedJob(job);
                  setView('details');
                }}
                className="group bg-background dark:bg-dark-background/50 border border-border dark:border-dark-border p-6 rounded-lg hover:border-primary cursor-pointer transition-all duration-300 flex justify-between items-center"
              >
                <div>
                  <h3 className="text-xl font-bold text-text-primary dark:text-dark-text-primary">{job.title}</h3>
                  <div className="flex items-center gap-4 text-text-secondary dark:text-dark-text-secondary mt-2 text-sm">
                    <span className="flex items-center gap-1.5"><MapPinIcon className="w-4 h-4" />{job.location}</span>
                    <span className="flex items-center gap-1.5"><BriefcaseIcon className="w-4 h-4" />{job.type}</span>
                  </div>
                </div>
                <ArrowRightIcon className="w-6 h-6 text-text-secondary dark:text-dark-text-secondary group-hover:text-primary transition-colors" />
              </div>
            ))}
          </div>
        );
      case 'details':
        if (!selectedJob) return null;
        return (
          <div className="animate-fade-in-up" style={{ animationDuration: '0.5s' }}>
            <div className="mb-8">
              <div className="flex items-center gap-6 text-text-secondary dark:text-dark-text-secondary mb-6">
                <span className="flex items-center gap-2"><MapPinIcon className="w-5 h-5 text-primary" /> {selectedJob.location}</span>
                <span className="flex items-center gap-2"><BriefcaseIcon className="w-5 h-5 text-primary" /> {selectedJob.type}</span>
              </div>
              <p className="text-text-secondary dark:text-dark-text-secondary text-lg">{selectedJob.description}</p>
            </div>

            <div className="mb-8">
              <h4 className="text-xl font-bold text-text-primary dark:text-dark-text-primary mb-4">Responsibilities</h4>
              <ul className="space-y-4 text-text-secondary dark:text-dark-text-secondary">
                {selectedJob.responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckBadgeIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-text-primary dark:text-dark-text-primary mb-4">Qualifications</h4>
              <ul className="space-y-4 text-text-secondary dark:text-dark-text-secondary">
                {selectedJob.qualifications.map((item, index) => (
                   <li key={index} className="flex items-start gap-3">
                    <CheckBadgeIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 text-center">
              <button onClick={() => setView('form')} className="bg-primary text-white dark:text-dark-background font-semibold px-8 py-3 rounded-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105 inline-block">
                Apply Now
              </button>
            </div>
          </div>
        );
      case 'form':
        if (!selectedJob) return null;
        return (
            <div className="animate-fade-in-up" style={{ animationDuration: '0.5s' }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-2">Full Name</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full bg-background dark:bg-dark-background/50 border border-border dark:border-dark-border rounded-md p-3 text-text-primary dark:text-dark-text-primary focus:ring-primary focus:border-primary transition" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-2">Email Address</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full bg-background dark:bg-dark-background/50 border border-border dark:border-dark-border rounded-md p-3 text-text-primary dark:text-dark-text-primary focus:ring-primary focus:border-primary transition" />
                </div>
                <div>
                  <label htmlFor="resume" className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-2">Resume / CV</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <PaperClipIcon className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                      <div className="flex text-sm text-text-secondary dark:text-dark-text-secondary justify-center">
                        <label htmlFor="resume-upload" className="relative cursor-pointer bg-surface dark:bg-dark-surface rounded-md font-medium text-primary hover:text-primary-hover focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-surface dark:focus-within:ring-offset-dark-surface focus-within:ring-primary px-1">
                          <span>Upload a file</span>
                          <input id="resume-upload" name="resume-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx" required/>
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      {resumeFile ? (
                        <p className="text-xs text-green-500 font-medium pt-1">{resumeFile.name}</p>
                      ) : (
                        <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full bg-primary text-white dark:text-dark-background font-semibold py-3 rounded-md hover:bg-primary-hover transition-colors duration-300">
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in-up"
      style={{ animationDuration: '0.3s' }}
    >
      <div className="bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded-lg shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-6 border-b border-border dark:border-dark-border flex-shrink-0">
          <div className="flex items-center gap-4">
            {view !== 'list' && (
              <button
                onClick={() => {
                  if (view === 'form') setView('details');
                  else if (view === 'details') {
                    setView('list');
                    setSelectedJob(null);
                  }
                }}
                className="text-text-secondary dark:text-dark-text-secondary hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Back"
              >
                <ArrowLeftIcon className="w-6 h-6" />
              </button>
            )}
            <h2 className="text-2xl font-bold text-text-primary dark:text-dark-text-primary">
              {view === 'list' && 'Open Positions'}
              {view === 'details' && selectedJob?.title}
              {view === 'form' && `Apply for ${selectedJob?.title}`}
            </h2>
          </div>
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
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default JobModal;