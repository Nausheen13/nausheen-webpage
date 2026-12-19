const JoinUs = () => {
  const phdScholarships = [
    {
      title: "President's Doctoral Scholarship",
      description: "University of Manchester doctoral scholarship opportunity.",
      href: "https://www.se.manchester.ac.uk/study/postgraduate-research/fees-and-funding/search-for-funding/presidents-doctoral-scholarship/"
    },
    {
      title: "Dean's Doctoral Scholarship",
      description: "Competitive doctoral funding scheme at Manchester.",
      href: "https://www.se.manchester.ac.uk/study/postgraduate-research/fees-and-funding/search-for-funding/deans-doctoral-scholarship/"
    },
    {
      title: "CSC Joint Scholarship",
      description: "Joint funding route for eligible PhD applicants.",
      href: "https://www.se.manchester.ac.uk/study/postgraduate-research/fees-and-funding/search-for-funding/china-scholarship-council-joint-scholarship/"
    },
    {
      title: "Dual-award PhD Program",
      description: "Joint doctoral training opportunity with partner institutions.",
      href: "https://www.manchester.ac.uk/study/postgraduate-research/golden/"
    }
  ];

  const postdocFellowships = [
    {
      title: "Marie Skłodowska-Curie Actions (MSCA) Postdoctoral Fellowships",
      description: "European postdoctoral fellowship scheme supporting international mobility.",
      href: "https://marie-sklodowska-curie-actions.ec.europa.eu/actions/postdoctoral-fellowships"
    },
    {
      title: "Leverhulme Trust Early Career Fellowships",
      description: "Fellowship scheme for outstanding early-career researchers.",
      href: "https://www.leverhulme.ac.uk/early-career-fellowships"
    },
    {
      title: "Royal Society Newton International Fellowship",
      description: "International fellowship supporting global postdoctoral researchers.",
      href: "https://royalsociety.org/grants/newton-international/"
    }
  ];

  return (
    <section id="join-us" className="py-2 sm:py-3 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-4">
            <div className="text-center mb-4">
              <h2 className="text-base font-bold tracking-tight text-primary sm:text-2xl">
                Join Us
              </h2>
              <p className="mt-1 text-base text-muted-foreground">
                We are always looking for passionate individuals to join our team.
              </p>
            </div>

            {/* Current Open Positions */}
            <div className="mb-2">
              <h3 className="text-base font-semibold text-primary mb-2">
                Current Open Positions
              </h3>
              <div className="grid gap-2 md:grid-cols-2">
                <a
                  href="https://lnkd.in/eNDuk-eV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent/10 border-accent border-2 rounded-lg p-2 lg:p-3 hover:bg-accent/20 transition-colors"
                >
                  <h4 className="text-base font-semibold text-primary leading-tight mb-1">
                    Fully Funded PhD: Lipid Nanoparticle Reactor Design
                  </h4>
                  <p className="text-sm text-muted-foreground leading-tight mb-1">
                    Co-supervised with Dr Omar Rivasplata
                  </p>
                  <p className="text-sm text-muted-foreground leading-tight mb-1">
                    🏠 Home applicants
                  </p>
                  <p className="text-sm font-medium text-primary leading-tight">
                    ⏳ Deadline: 4 December 2026
                  </p>
                </a>
                <a
                  href="https://lnkd.in/ebtRX2_k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent/10 border-accent border-2 rounded-lg p-2 lg:p-3 hover:bg-accent/20 transition-colors"
                >
                  <h4 className="text-base font-semibold text-primary leading-tight mb-1">
                    Fully Funded PhD: AI Agents for Designing Vaccine Reactors
                  </h4>
                  <p className="text-sm text-muted-foreground leading-tight mb-1">
                    Co-supervised with Prof Jayne Lawrence MBE
                  </p>
                  <p className="text-sm text-muted-foreground leading-tight mb-1">
                    🌍 Home & International applicants
                  </p>
                  <p className="text-sm font-medium text-primary leading-tight">
                    📢 Round 2 open | Deadline: 15 January 2027
                  </p>
                </a>
                <a
                  href="/nausheen-webpage/phd-opportunity.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent/10 border-accent border-2 rounded-lg p-2 lg:p-3 hover:bg-accent/20 transition-colors"
                >
                  <h4 className="text-base font-semibold text-primary leading-tight mb-1">
                    Fully Funded PhD: Hybrid ML-Physics Optimisation Framework for Pharmaceutical Reactors
                  </h4>
                  <p className="text-sm text-muted-foreground leading-tight mb-1">
                    🏠 Home applicants
                  </p>
                </a>
              </div>
            </div>

            {/* PhD and Postdoctoral Inquiries */}
            <div className="mb-2">
              <h3 className="text-base font-semibold text-primary mb-2">
                PhD and Postdoctoral Inquiries
              </h3>
              <div className="bg-card border border-border rounded-lg p-2 lg:p-3">
                <p className="text-base text-foreground leading-tight mb-1">
                  If you are interested in working with us, please send an email with your CV
                  and a brief statement of motivation. Please use the email title{' '}
                  <span className="font-medium">"PhD/Postdoc Inquiry – Your Name"</span>.
                </p>
                <p className="text-base text-foreground leading-tight">
                  Prospective applicants are encouraged to apply through the competitive schemes listed below.
                </p>
              </div>
            </div>

            {/* PhD Scholarships */}
            <div className="mb-2">
              <h3 className="text-base font-semibold text-primary mb-2">
                Other PhD Scholarships
              </h3>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
                {phdScholarships.map((scheme, index) => (
                  <a
                    key={index}
                    href={scheme.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-lg p-2 lg:p-3 transition-colors border ${
                      scheme.highlight
                        ? 'bg-accent/10 border-accent border-2 hover:bg-accent/20'
                        : 'bg-card border-border hover:border-accent'
                    }`}
                  >
                    <h4 className="text-base font-semibold text-primary leading-tight mb-1">
                      {scheme.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-tight">
                      {scheme.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* Postdoctoral Fellowships */}
            <div>
              <h3 className="text-base font-semibold text-primary mb-2">
                Postdoctoral Fellowships
              </h3>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {postdocFellowships.map((fellowship, index) => (
                  <a
                    key={index}
                    href={fellowship.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-card border border-border rounded-lg p-2 lg:p-3 hover:border-accent transition-colors"
                  >
                    <h4 className="text-base font-semibold text-primary leading-tight mb-1">
                      {fellowship.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-tight">
                      {fellowship.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
