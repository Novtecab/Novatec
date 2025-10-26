import React from 'react';

const clients = [
  { name: 'AutoCorp', logoUrl: 'https://picsum.photos/seed/logo1/200/100', link: '#' },
  { name: 'DriveForward', logoUrl: 'https://picsum.photos/seed/logo2/200/100', link: '#' },
  { name: 'NextGen Mobility', logoUrl: 'https://picsum.photos/seed/logo3/200/100', link: '#' },
  { name: 'Quantum Motors', logoUrl: 'https://picsum.photos/seed/logo4/200/100', link: '#' },
  { name: 'EvoTech', logoUrl: 'https://picsum.photos/seed/logo5/200/100', link: '#' },
  { name: 'Circuit Cars', logoUrl: 'https://picsum.photos/seed/logo6/200/100', link: '#' },
];

const Clients: React.FC = () => {
  return (
    <section id="clients" className="py-20 md:py-24 bg-surface dark:bg-dark-surface">
      <div className="container mx-auto px-6">
        <h3 className="text-center text-base font-semibold text-text-secondary dark:text-dark-text-secondary tracking-wider uppercase mb-12">
          Trusted by industry leaders
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {clients.map((client, index) => (
            <a
              key={index}
              href={client.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${client.name}`}
            >
              <img
                src={client.logoUrl}
                alt={client.name}
                className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 dark:invert"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;