import { ExternalLink, FileText, Github, Linkedin, Mail, User } from 'lucide-react';
import { Link } from "react-router-dom";

const Hero = () => {
  const quickLinks = [
    { name: 'Email', href: 'mailto:nausheen.basha@manchester.ac.uk', icon: Mail },
    /*{ name: 'CV', href: '#', icon: FileText },*/
    { name: 'Google Scholar', href: 'https://scholar.google.com/citations?user=fFbAfN0AAAAJ&hl=en', icon: ExternalLink },
    /*{ name: 'ORCID', href: 'https://orcid.org/0009-0001-9011-3345', icon: User },*/
    { name: 'GitHub', href: 'https://github.com/Computational-Design-Intelligence', icon: Github },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nausheenbasha', icon: Linkedin },
  ];

  return (
    <section className="py-1 sm:py-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="lg:col-span-7 xl:col-span-8">
            <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-5xl lg:text-3xl">
              Dr. Nausheen Basha
            </h1>

            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              <span className="underline">Computational</span> Fluid Dynamics + 
              <span className="underline"> Design</span> + 
              Artificial <span className="underline"> Intelligence</span> = 
              Computational Design Intelligence
            </p>

            <div className="mt-4 space-y-2">
              <p className="text-sm text-foreground leading-relaxed">
                I am a Lecturer (Assistant Professor) in Chemical Engineering at{' '}
                <a
                  href="https://www.manchester.ac.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  the University of Manchester
                </a>, specialising in Digital Manufacturing and AI. I am building a research group focused on machine learning for engineering systems, combining computational fluid dynamics, optimisation, and advanced manufacturing to accelerate the design of next-generation chemical technologies.
              </p>

              <p className="text-sm text-foreground leading-relaxed">
                Previously, I was a Research Associate in the Department of Chemical Engineering at{' '}
                <a
                  href="https://www.imperial.ac.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Imperial College London
                </a>, working with Prof. Omar K. Matar.
              </p>
            </div>

            <p className="mt-3 text-sm text-foreground">
              Why Computational Design Intelligence? —{' '}
              <Link to="/design-story" className="text-accent hover:underline">
                Explore the story of geometry, physics and design.
              </Link>
            </p>

            {/* Quick Links */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-4">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-border rounded-md hover:bg-muted hover:text-accent transition-colors duration-200"
                    >
                      <Icon className="h-4 w-4" />
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Profile Photo */}
          <div className="mt-8 lg:mt-0 lg:col-span-5 xl:col-span-4">
            <div className="aspect-square max-w-[260px] mx-auto bg-muted rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src="Nausheen.jpg"
                alt="Dr. Nausheen Basha"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Join Us Callout */}
        <div className="mt-2 bg-muted/60 border border-border rounded-xl p-4 max-w-1xl">
          <p className="text-sm font-semibold text-primary leading-snug">
            Interested in joining the group?
          </p>

          <p className="mt-1 text-sm text-foreground">
            We are always looking for motivated researchers to work on machine learning and fluids.
          </p>

          <Link
            to="/join-us"
            className="inline-block mt-1 px-4 py-2 text-xs font-semibold text-white bg-primary rounded-md hover:opacity-90 transition"
          >
            View Opportunities →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;