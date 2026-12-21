const People = () => {
  const groupMembers = [
    {
      name: "Julius Ramlau",
      role: "PhD Student",
      affiliation: "MPhil University of Cambridge",
      project: "Deep Learning for crystallisation reactors",
      startDate: "2025",
      coSupervisors: "Prof Omar Matar",
      image: "julius.jpeg",
      status: "current" as const
    },
    {
      name: "Eerik Cockin",
      role: "PhD Student",
      affiliation: "MEng University of Nottingham",
      project: "Generative and Hybrid AI for Pharmaceutical Reactor Design",
      startDate: "2026",
      coSupervisors: "Dr Dongda Zhang & Dr Omar Rivasplata",
      image: "eerik.jpg",
      status: "current" as const
    },
    {
      name: "Samantha Adejetey",
      role: "PhD Student",
      affiliation: "MEng Imperial College London",
      project: "Deep Learning Models for Dissolution Dynamics in Gastrointestinal Geometries",
      startDate: "2026",
      coSupervisors: "Prof Omar Matar",
      image: "samantha.jpg",
      status: "current" as const
    },
    {
      name: "Timur Filyk",
      role: "Intern",
      affiliation: "Integrated Masters in Physics, University of Manchester",
      project: "Categorical Bayesian Optimisation for Dynamic Boundaries",
      startDate: "2026",
      image: "timur.jpg",
      status: "current" as const
    },
    {
      name: "This could be you!",
      role: "Postdoctoral Researcher",
      affiliation: "",
      project: "TBC",
      status: "hiring" as const
    },
    {
      name: "This could be you!",
      role: "PhD Student",
      affiliation: "",
      project: "TBC",
      status: "hiring" as const
    }
  ];

  const collaboratingStudents = [
    {
      name: "Aynur Atalay",
      role: "PhD, Imperial College London and BASF",
      collaboration: "Active learning and Gaussian process models for bubble size distribution in impinging jets",
      image: "aynur.jpg"
    },
    {
      name: "Friedrich Hastedt",
      role: "PhD, The Sargent Centre for Process Systems Engineering, Imperial College London",
      collaboration: "Geometry-Conditioned Graph Neural Nets",
      image: "fred.jpg"
    },
    {
      name: "Dr Tom Savage",
      role: "PhD (The Sargent Centre for Process Systems Engineering, Imperial College London), alumni, currently: Palantir",
      collaboration: "Multi-fidelity Bayesian Optimisation for reactors",
      image: "tom.jpg"
    },
    {
      name: "Santhiya Thiagarajan",
      role: "PhD, Centre for Medicines Manufacturing, University of Strathclyde",
      collaboration: "Computational and reduced order models for drug dissolution in gastro-intestinal tract",
      image: "santhiya.jpg"
    },
    {
      name: "Marco Barbacci Schettino",
      role: "Undergraduate - Final year, Imperial College London",
      collaboration: "Multi-fidelity Bayesian optimisation with variational autoencoders for reactors",
      image: "marco.jpg"
    },
    {
      name: "Tom Slade",
      role: "Undergraduate - Final year, Imperial College London",
      collaboration: "Multi-fidelity Bayesian optimisation with variational autoencoders for reactors",
      image: "tomS.jpg"
    }
  ];

  const keyCollaborators = [
    {
      name: "Prof Omar Matar",
      role: "Professor of Fluid Mechanics, Head Chemical Engineering, Imperial College London",
      image: "omar.jpg"
    },
    {
      name: "Dr Hongying Li",
      role: "Assistant Professor, Nanyang Technological University, Singapore",
      image: "hongying.jpg"
    },
    {
      name: "Dr Antonio del Rio Chanona",
      role: "Associate Professor, Imperial College London",
      image: "antonio.jpg"
    },
    {
      name: "Dr Tolga Birdal",
      role: "Assistant Professor, Department of Computing, Imperial College London",
      image: "tolga.jpg"
    },
    {
      name: "Dr Jonathan McDonough",
      role: "Associate Professor, Newcastle University",
      image: "jonathan.png"
    },
    {
      name: "Dr Cameron Brown",
      role: "Reader, Centre for Medicines Manufacturing, University of Strathclyde",
      image: "cameron.jpg"
    }
  ];

  return (
    <section id="people" className="py-2 sm:py-3 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-4">
            <div className="text-center mb-4">
              <h2 className="text-base font-bold tracking-tight text-primary sm:text-2xl">
                People
              </h2>
              <p className="mt-1 text-base text-muted-foreground">
                Collaborating with talented researchers and students to advance the field.
              </p>
            </div>

            {/* Group Members */}
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-primary mb-2">Group Members</h3>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
                {groupMembers.map((member, index) => (
                  <div
                    key={index}
                    className={`bg-card border rounded-lg p-2 [&_p]:m-0 ${
                      member.status === 'hiring'
                        ? 'border-dashed border-border opacity-70'
                        : 'border-border'
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="w-20 h-20 bg-muted rounded-full flex-shrink-0 overflow-hidden">
                        {member.status === 'current' && member.image ? (
                          <>
                            <img
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                              }}
                            />
                            <div className="hidden w-full h-full items-center justify-center bg-muted">
                              <p className="text-muted-foreground text-xs text-center">Photo</p>
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-muted">
                            <p className="text-muted-foreground text-xs text-center">
                              {member.status === 'hiring' ? '+' : 'Photo'}
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 flex flex-col justify-center gap-0.5">
                        <h4 className="text-sm font-semibold text-primary leading-tight">{member.name}</h4>
                        <p className="text-xs font-medium text-accent leading-tight">
                          {member.role}{member.startDate ? ` (${member.startDate})` : ''}
                        </p>
                        <p className="text-xs text-muted-foreground leading-tight">{member.affiliation}</p>
                        <p className="text-xs text-foreground leading-tight">{member.project}</p>
                        {member.coSupervisors && (
                          <p className="text-xs text-muted-foreground leading-tight">
                            Co-supervised with {member.coSupervisors}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Collaborating Students */}
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-primary mb-2">Collaborating Students</h3>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {collaboratingStudents.map((student, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-2 pb-1">
                    <div className="flex gap-3">
                      <div className="w-20 h-20 bg-muted rounded-full flex-shrink-0 overflow-hidden">
                        <img
                          src={student.image}
                          alt={student.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center bg-muted">
                          <p className="text-muted-foreground text-xs text-center">Photo</p>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col justify-center gap-0">
                        <h4 className="text-sm font-semibold text-primary leading-tight m-0">{student.name}</h4>
                        <p className="text-xs font-medium text-accent leading-tight m-0">{student.role}</p>
                        <p className="text-xs text-foreground leading-tight m-0 mt-1">
                          <strong className="font-semibold">Collaboration:</strong> {student.collaboration}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Key Collaborators */}
            <div>
              <h3 className="text-sm font-semibold text-primary mb-2">Other Key Collaborators</h3>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {keyCollaborators.map((collaborator, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-2 [&_p]:m-0">
                    <div className="flex gap-3">
                      <div className="w-20 h-20 bg-muted rounded-full flex-shrink-0 overflow-hidden">
                        <img
                          src={collaborator.image}
                          alt={collaborator.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center bg-muted">
                          <p className="text-muted-foreground text-xs text-center">Photo</p>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col justify-center gap-0.5">
                        <h4 className="text-sm font-semibold text-primary leading-tight">{collaborator.name}</h4>
                        <p className="text-xs text-foreground leading-tight">{collaborator.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default People;
