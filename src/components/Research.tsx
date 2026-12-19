const Research = () => {
  const researchProjects = [
    {
      title: "Deep Learning for Physical Systems",
      description: [
        "High-fidelity simulations of complex flows, multiphase systems, and transport phenomena are often too computationally expensive for rapid analysis, design, and decision-making. At the same time, many machine learning models struggle to generalise across changing geometries and physical regimes.",
        "We develop scientific machine learning methods that learn directly from simulation and experimental data while respecting the underlying physics of the system. Our work focuses on geometry-aware learning, surrogate modelling, and reduced-order representations that make complex physical systems faster to predict and easier to explore."
      ],
      image: "GNN.png"
    },
    {
      title: "AI-Driven Optimisation and Design Discovery",
      description: [
        "Engineering design spaces are often high-dimensional, expensive to evaluate, and difficult to search efficiently. Traditional optimisation approaches may require hundreds of simulations or experiments, making them too slow for practical design discovery.",
        "We build AI-driven optimisation frameworks that identify promising designs and operating conditions using far fewer evaluations. Our work includes Bayesian optimisation, multi-fidelity strategies, and methods for discrete and hybrid design spaces, enabling faster and more scalable discovery of high-performing engineering solutions."
      ],
      image: "optimisation.png"
    },
    {
      title: "Advanced Reactor and Process Engineering",
      description: [
        "Many important systems in chemical engineering, including reactors, sprays, crystallisation platforms, and emerging energy and pharmaceutical technologies are difficult to design because performance depends on strong interactions between geometry, flow, transport, and operating conditions.",
        "We combine CFD, machine learning, and optimisation to better understand and accelerate the design of these systems. By linking fundamental modelling with application-driven engineering problems, we aim to develop more efficient, scalable, and sustainable process technologies."
      ],
      image: "reactor.jpg"
    }
  ];

  return (
    <section id="research" className="py-2 sm:py-3 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-4">
            <div className="text-center mb-4">
              <h2 className="text-base font-bold tracking-tight text-primary sm:text-2xl">
                Research
              </h2>
              <p className="mt-1 text-base text-muted-foreground">
                Advancing the intersection of machine learning and fluid dynamics for next-generation chemical technologies
              </p>
            </div>

            <div className="space-y-2">
              {researchProjects.map((project, index) => (
                <div key={index} className="bg-card rounded-lg border border-border p-2 lg:p-3">
                  <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
                    <div className="lg:col-span-4 mb-8 lg:mb-0">
                      <div className="h-48 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                          }}
                        />
                        <div className="hidden w-full h-full items-center justify-center">
                          <p className="text-muted-foreground text-center px-4">
                            Research Figure
                            <br />
                            <span className="text-sm">(To be added)</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="text-base font-semibold text-primary mb-4 leading-tight">
                        {project.title}
                      </h3>
                      <div className="prose prose-xs max-w-none">
                        {project.description.map((paragraph, pIndex) => (
                          <p key={pIndex} className="mb-4 text-base text-foreground leading-tight">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
