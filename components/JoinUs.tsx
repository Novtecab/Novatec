import React, { useState } from 'react';
import JobModal from './JobModal';
import { Job } from '../types';

const openPositions: Job[] = [
  {
    id: 1,
    title: 'Senior Embedded Software Engineer',
    location: 'Gothenburg, Sweden',
    type: 'Full-time',
    description: 'We are seeking an experienced Embedded Software Engineer to design, develop, and test software for our next-generation automotive control units.',
    responsibilities: [
      'Architect and develop real-time software for embedded systems.',
      'Collaborate with hardware teams to bring up and debug new boards.',
      'Develop device drivers and middleware for various peripherals.',
      'Implement and optimize software for performance and memory usage.',
      'Participate in code reviews and maintain high software quality standards.',
    ],
    qualifications: [
      '5+ years of experience in embedded C/C++ development.',
      'Strong understanding of real-time operating systems (RTOS).',
      'Experience with automotive communication protocols (CAN, LIN, Ethernet).',
      'Familiarity with ISO 26262 functional safety standards.',
      'B.S. or M.S. in Computer Science, Electrical Engineering, or a related field.',
    ],
  },
  {
    id: 2,
    title: 'Automotive QA Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our quality assurance team to ensure our automotive software meets the highest standards of reliability, safety, and performance.',
    responsibilities: [
      'Develop and execute manual and automated test plans.',
      'Design and build test automation frameworks.',
      'Identify, document, and track software defects.',
      'Perform integration, system, and performance testing.',
      'Work closely with development teams to ensure quality throughout the SDLC.',
    ],
    qualifications: [
      '3+ years of experience in software quality assurance.',
      'Experience with scripting languages like Python or Shell.',
      'Knowledge of testing methodologies and tools for embedded systems.',
      'Experience with HIL (Hardware-in-the-Loop) testing is a plus.',
      'Excellent problem-solving skills and attention to detail.',
    ],
  },
  {
    id: 3,
    title: 'Technical Project Manager - Automotive',
    location: 'Gothenburg, Sweden',
    type: 'Contract',
    description: 'Lead complex automotive software projects from conception to delivery, ensuring they are completed on time, within scope, and on budget.',
    responsibilities: [
        'Define project scope, goals, and deliverables.',
        'Develop detailed project plans and manage project timelines.',
        'Coordinate internal resources and third parties/vendors.',
        'Manage project risks and implement mitigation strategies.',
        'Communicate project status to stakeholders and senior management.'
    ],
    qualifications: [
        '5+ years of experience in project management in a technical environment.',
        'Proven track record of successfully delivering software projects.',
        'Strong understanding of automotive software development processes.',
        'Excellent communication and leadership skills.',
        'PMP or Agile certification is a plus.',
    ],
  }
];

const JoinUs: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="join-us" className="py-20 md:py-32 bg-surface dark:bg-dark-surface text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary mb-4">Build the Future With Us</h2>
          <p className="text-lg text-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto mb-8">
            We are a team of passionate engineers and problem-solvers dedicated to shaping the future of mobility. If you thrive on challenges and want to make an impact, check out our open positions.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white dark:text-dark-background font-semibold px-8 py-3 rounded-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105"
          >
            Explore Open Positions
          </button>
        </div>
      </section>
      <JobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        jobs={openPositions}
      />
    </>
  );
};

export default JoinUs;