const Research = () => {
  const researchProjects = [
    {
      title: "Geometry-Aware Scientific Machine Learning",
      description: [
        "Predicting complex physical phenomena across different geometries remains a fundamental challenge in computational engineering. Conventional numerical simulations are computationally expensive, while existing machine learning models often struggle to generalise beyond the geometries and physical regimes encountered during training.",
        <>We develop scientific machine learning methods that capture high-dimensional relationships between geometry and physical behaviour. Our research focuses on geometry-aware learning, probabilistic surrogate modelling, transferable physical representations and uncertainty quantification. By learning these relationships, we enable not only reliable predictions across unexplored design spaces but also <strong>inverse optimisation</strong>, identifying geometries that give rise to desired physical behaviour.</>
      ],
      models: ["Variational autoencoders", "Diffusion models", "Graph neural networks", "Fourier neural operators"],
      image: "GNN.png",
      publications: [
        {
          authors: "J.H. Ramlau, F. Hastedt, T. Birdal, E.A. del Rio Chanona, N. Basha, O.K. Matar",
          title: "Learning Interface Breakup: A Geometry-Conditioned Latent Surrogate for Spray Formation",
          venue: "ICML AI4Science Workshop, 2026",
          href: "https://arxiv.org/abs/2606.16587"
        }
      ]
    },
    {
      title: "Design Space Exploration and Optimisation",
      description: [
        "Engineering design spaces are often high-dimensional, nonlinear and expensive to evaluate, with complex relationships between geometry, operating conditions and performance. Efficiently identifying promising designs while balancing computational cost and predictive accuracy remains a significant challenge.",
        "We develop data-driven optimisation strategies that learn design\u2013performance relationships and intelligently guide the selection of simulations and experiments. Our research encompasses Bayesian optimisation, multi-fidelity modelling, active learning and optimisation across continuous, discrete and hybrid design spaces."
      ],
      models: ["Gaussian processes", "Bayesian optimisation", "Multi-fidelity modelling"],
      image: "optimisation.png",
      publications: [
        {
          authors: "T. Savage, N. Basha, J. McDonough, J. Krassowski, O.K. Matar, E.A. del Rio Chanona",
          title: "Machine Learning-Assisted Discovery of Flow Reactor Designs",
          venue: "Nature Chemical Engineering, 1, 522\u2013531, 2024",
          href: "https://doi.org/10.1038/s44286-024-00099-1"
        },
        {
          authors: "N. Basha, T. Savage, J. McDonough, E.A. del Rio Chanona, O.K. Matar",
          title: "Discovery of Mixing Characteristics for Enhancing Coiled Reactor Performance through a Bayesian Optimisation-CFD Approach",
          venue: "Chemical Engineering Journal, 473, 145217, 2023",
          href: "https://doi.org/10.1016/j.cej.2023.145217"
        }
      ]
    },
    {
      title: "Generative and Inverse Design",
      description: [
        "Conventional engineering design relies heavily on predefined geometric parameterisations, which can restrict the discovery of fundamentally different and potentially superior designs. Expanding the accessible design space while ensuring physical and computational feasibility presents a significant challenge.",
        "We develop generative and inverse design methods that learn meaningful geometric representations and enable the discovery of novel engineering configurations. Our research integrates geometric learning, generative modelling and physics-based guidance to create designs that satisfy desired performance, manufacturability and simulation requirements."
      ],
      models: ["Conditional generative models", "Flow matching", "Geometric representation learning"],
      image: "reactor.jpg",
      publications: []
    },
    {
      title: "Multiscale and Multiphysics Modelling",
      description: [
        "Engineering systems frequently involve coupled physical and chemical phenomena spanning multiple spatial and temporal scales \u2014 from nanoscale material formation to reactor-scale fluid dynamics. Capturing these interactions computationally, and connecting them to macroscopic design and operating decisions, remains a fundamental modelling challenge.",
        "We develop multiscale and multiphysics computational frameworks that couple fluid dynamics with physicochemical models describing species transport, phase behaviour, particle nucleation, growth and assembly. Our current applications include lipid nanoparticle nanoprecipitation for mRNA therapeutics, crystallisation processes for small-molecule pharmaceuticals, patient-specific gastrointestinal dissolution modelling, and reactive mixing in impinging jet and coiled reactor geometries."
      ],
      models: ["CFD–population balance coupling", "Volume-of-fluid methods", "Species transport modelling"],
      image: "placeholder",
      publications: []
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
                    {project.image && (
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
                    )}

                    <div className={project.image ? "lg:col-span-8" : "lg:col-span-12"}>
                      <h3 className="text-base font-semibold text-primary mb-2 leading-tight">
                        {project.title}
                      </h3>
                      {project.models && project.models.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {project.models.map((model, mIndex) => (
                            <span
                              key={mIndex}
                              className="inline-block px-2 py-0.5 text-xs font-medium bg-accent/10 text-accent rounded-full border border-accent/20"
                            >
                              {model}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="prose prose-xs max-w-none">
                        {project.description.map((paragraph, pIndex) => (
                          <p key={pIndex} className="mb-4 text-base text-foreground leading-tight">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                      {project.publications.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm font-semibold text-primary mb-1">Selected publications:</p>
                          <ul className="space-y-1">
                            {project.publications.map((pub, pIndex) => (
                              <li key={pIndex} className="text-sm text-muted-foreground leading-tight">
                                {pub.authors}. <em>{pub.title}</em>. {pub.venue}.{' '}
                                <a
                                  href={pub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline hover:text-accent"
                                >
                                  [Link]
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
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
