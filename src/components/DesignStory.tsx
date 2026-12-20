const DesignStory = () => {
  return (
    <section className="py-2 sm:py-3">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center py-12 sm:py-16 max-w-2xl mx-auto">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-primary leading-tight">
            The Intelligence of Geometry
          </h1>
          <p className="mt-2 text-base text-muted-foreground tracking-wide">
            Computational Design Intelligence
          </p>
        </div>

        {/* Staves */}
        <div className="space-y-0">

          {/* STAVE I — Nature's Design */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="bg-muted/30 flex items-center justify-center p-8 sm:p-10 min-h-[300px]">
              <svg className="w-full max-w-[340px]" viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="180" r="145" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                <path d="M200,180 C200,140 230,110 260,110 C300,110 320,140 320,180 C320,230 280,270 230,270 C170,270 130,220 130,160 C130,90 185,40 255,40 C340,40 370,120 370,180"
                  fill="none" stroke="currentColor" strokeWidth="1.8" className="text-foreground/70" />
                <path d="M200,180 C200,160 215,145 230,145 C250,145 260,160 260,180 C260,205 240,225 215,225 C185,225 165,200 165,170 C165,135 190,110 225,110 C270,110 295,140 295,180"
                  fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/45" />
                <path d="M200,180 C200,170 208,162 218,162 C230,162 238,172 238,182 C238,196 226,208 212,208 C196,208 185,194 185,178"
                  fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/30" />
                <circle cx="200" cy="180" r="2.5" fill="currentColor" className="text-foreground/50" />
                <line x1="200" y1="180" x2="230" y2="145" stroke="currentColor" strokeWidth="0.7" className="text-muted-foreground/40" />
                <line x1="200" y1="180" x2="260" y2="175" stroke="currentColor" strokeWidth="0.7" className="text-muted-foreground/40" />
                <line x1="200" y1="180" x2="240" y2="225" stroke="currentColor" strokeWidth="0.7" className="text-muted-foreground/40" />
                <line x1="200" y1="180" x2="165" y2="200" stroke="currentColor" strokeWidth="0.7" className="text-muted-foreground/40" />
                <line x1="200" y1="180" x2="175" y2="140" stroke="currentColor" strokeWidth="0.7" className="text-muted-foreground/40" />
                <text x="200" y="335" textAnchor="middle" fontSize="11" fill="currentColor" className="text-muted-foreground" letterSpacing="0.05em">
                  Logarithmic spiral — growth under constant proportion
                </text>
              </svg>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave I</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">Nature's Design</h2>
              <p className="text-sm text-foreground leading-relaxed mb-3 max-w-[460px]">
                Long before humans began to design, evolution was already exploring geometry. The spiral of a nautilus shell accommodates growth while distributing mechanical stress. The branching architecture of lungs maximises the surface available for gas exchange within a finite volume. The hollow bones of birds balance structural strength with the lightness that flight demands.
              </p>
              <p className="text-sm text-foreground leading-relaxed max-w-[460px]">
                Across the living world, geometry is inseparable from function. Shape determines how materials bear load, how fluids move and how organisms survive.
              </p>
            </div>
          </div>

          {/* STAVE II — From Observation to Intuition */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12 order-2 lg:order-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave II</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">From Observation to Intuition</h2>
              <p className="text-sm text-foreground leading-relaxed mb-3 max-w-[460px]">
                Humans recognised this relationship long before they could describe it mathematically. The curvature of a vessel changes how liquid pours. The bore of a flute determines its voice.
              </p>
              <p className="text-sm text-foreground leading-relaxed max-w-[460px]">
                Through centuries of craftsmanship and experimentation, people learned to manipulate geometry to achieve desired outcomes — often without understanding the underlying physics, but always guided by the conviction that getting the shape right was the key to getting the function right.
              </p>
            </div>
            <div className="bg-muted/30 flex items-center justify-center p-8 sm:p-10 min-h-[300px] order-1 lg:order-2">
              <svg className="w-full max-w-[340px]" viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="180" r="145" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                {/* Vessel */}
                <g transform="translate(120, 60)">
                  <path d="M30,20 C30,15 35,10 40,10 L55,10 C60,10 65,15 65,20 L65,25 C75,35 80,55 80,80 C80,120 70,150 60,170 L60,185 C60,190 55,195 50,195 L45,195 C40,195 35,190 35,185 L35,170 C25,150 15,120 15,80 C15,55 20,35 30,25 Z"
                    fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/70" />
                  <path d="M15,80 Q-5,80 -5,100" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3,3" className="text-muted-foreground/50" />
                  <path d="M80,80 Q100,80 100,100" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3,3" className="text-muted-foreground/50" />
                  <path d="M35,60 C40,70 55,70 60,60" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-muted-foreground/30" />
                  <path d="M30,90 C38,100 57,100 65,90" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-muted-foreground/30" />
                  <path d="M28,120 C35,130 60,130 67,120" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-muted-foreground/30" />
                </g>
                {/* Flute */}
                <g transform="translate(240, 55)">
                  <rect x="20" y="10" width="12" height="200" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/70" />
                  <circle cx="26" cy="60" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/50" />
                  <circle cx="26" cy="90" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/50" />
                  <circle cx="26" cy="120" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/50" />
                  <circle cx="26" cy="150" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/50" />
                  <circle cx="26" cy="180" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/50" />
                  <path d="M42,40 C50,55 50,75 42,90 C34,105 34,125 42,140 C50,155 50,175 42,190"
                    fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                  <path d="M48,40 C56,55 56,75 48,90 C40,105 40,125 48,140 C56,155 56,175 48,190"
                    fill="none" stroke="currentColor" strokeWidth="0.6" className="text-muted-foreground/25" />
                </g>
                <text x="200" y="335" textAnchor="middle" fontSize="11" fill="currentColor" className="text-muted-foreground" letterSpacing="0.05em">
                  Shape as craft — curvature governs flow and resonance
                </text>
              </svg>
            </div>
          </div>

          {/* STAVE III — When Geometry Became Science */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="bg-muted/30 flex items-center justify-center p-8 sm:p-10 min-h-[300px]">
              <svg className="w-full max-w-[340px]" viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-foreground/40" />
                  </marker>
                </defs>
                <circle cx="200" cy="180" r="145" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                {/* Chladni plate */}
                <g transform="translate(80, 60)">
                  <rect x="0" y="0" width="100" height="100" rx="4" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                  <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                  <path d="M0,0 Q50,50 100,100" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/40" />
                  <path d="M100,0 Q50,50 0,100" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/40" />
                  <circle cx="25" cy="25" r="1.5" fill="currentColor" className="text-muted-foreground/50" />
                  <circle cx="75" cy="25" r="1.5" fill="currentColor" className="text-muted-foreground/50" />
                  <circle cx="25" cy="75" r="1.5" fill="currentColor" className="text-muted-foreground/50" />
                  <circle cx="75" cy="75" r="1.5" fill="currentColor" className="text-muted-foreground/50" />
                  <text x="50" y="118" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Chladni, 1787</text>
                </g>
                {/* Dean vortices */}
                <g transform="translate(210, 170)">
                  <circle cx="55" cy="55" r="45" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                  <ellipse cx="35" cy="55" rx="18" ry="30" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                  <ellipse cx="75" cy="55" rx="18" ry="30" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                  <path d="M28,35 C22,40 22,50 28,55" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-foreground/40" markerEnd="url(#arrow)" />
                  <path d="M82,35 C88,40 88,50 82,55" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-foreground/40" markerEnd="url(#arrow)" />
                  <text x="55" y="118" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Dean vortices, 1928</text>
                </g>
                {/* D'Arcy Thompson grid */}
                <g transform="translate(220, 55)">
                  <path d="M0,0 C20,5 40,8 60,5 C80,2 90,0 100,0" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M0,25 C20,30 40,38 60,35 C80,28 90,25 100,22" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M0,50 C20,55 40,65 60,62 C80,55 90,50 100,45" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M0,75 C20,78 40,85 60,80 C80,75 90,72 100,68" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M0,0 C2,20 5,40 3,60 C1,75 0,75 0,75" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M33,3 C35,22 38,45 35,62 C33,75 30,78 30,78" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M66,5 C68,25 70,48 67,65 C65,76 62,80 60,80" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M100,0 C98,20 96,45 95,60 C94,70 92,68 90,68" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-border" />
                  <path d="M10,40 C20,20 50,15 70,25 C85,32 95,38 100,35 C95,42 85,48 70,50 C50,55 20,55 10,40Z"
                    fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                  <text x="50" y="98" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Thompson, 1917</text>
                </g>
              </svg>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave III</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">When Geometry Became Science</h2>
              <p className="text-sm text-foreground leading-relaxed mb-3 max-w-[460px]">
                When science began to ask why, geometry was at the centre of the answer. Chladni revealed how the shape of a vibrating plate governs its resonance patterns — making sound visible. D'Arcy Thompson (1917) argued that biological forms emerge through physical and mathematical principles acting on shape.
              </p>
              <p className="text-sm text-foreground leading-relaxed mb-4 max-w-[460px]">
                In fluid mechanics, Taylor (1923) demonstrated how geometry, rotation and fluid properties govern the emergence of vortices. Dean (1927, 1928) showed that introducing curvature into a pipe fundamentally reorganises its internal flow — generating secondary circulation without any moving parts.
              </p>
              <p className="text-sm font-medium italic text-primary pl-4 border-l-[3px] border-border leading-snug max-w-[460px]">
                Geometry does not merely contain physical processes. It organises them.
              </p>
            </div>
          </div>

          {/* STAVE IV — A New Era of Geometric Freedom */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12 order-2 lg:order-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave IV</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">A New Era of Geometric Freedom</h2>
              <p className="text-sm text-foreground leading-relaxed mb-3 max-w-[460px]">
                Advances in additive manufacturing and computational modelling have opened unprecedented possibilities for engineering design. We can now create intricate reactor geometries — complex coil paths, varying cross-sections, internal features — that were previously impossible to manufacture.
              </p>
              <p className="text-sm text-foreground leading-relaxed max-w-[460px]">
                Yet the ability to manufacture a geometry does not mean we know which geometry to manufacture. The design spaces are vast, the underlying physics is complex, and evaluating every conceivable configuration is computationally prohibitive.
              </p>
            </div>
            <div className="bg-muted/30 flex items-center justify-center p-8 sm:p-10 min-h-[300px] order-1 lg:order-2">
              <svg className="w-full max-w-[340px]" viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="180" r="145" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                {/* Complex coiled reactor */}
                <g transform="translate(70, 50)">
                  <path d="M40,30 C60,20 80,30 90,50 C100,70 90,90 70,100 C50,110 30,100 20,80 C10,60 20,40 40,30"
                    fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground/60" />
                  <path d="M45,50 C55,45 70,50 75,60 C80,70 75,82 65,87 C55,92 42,87 37,77 C32,67 37,55 45,50"
                    fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/40" />
                  <ellipse cx="40" cy="30" rx="8" ry="5" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                  <ellipse cx="90" cy="50" rx="10" ry="6" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                  <ellipse cx="20" cy="80" rx="6" ry="8" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                </g>
                {/* Cross-sections */}
                <g transform="translate(70, 230)">
                  <circle cx="30" cy="30" r="20" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <ellipse cx="100" cy="30" rx="25" ry="15" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <path d="M170,10 L175,22 L188,22 L178,30 L182,43 L170,36 L158,43 L162,30 L152,22 L165,22Z"
                    fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <path d="M230,10 L230,50 C250,50 260,35 260,30 C260,25 250,10 230,10Z"
                    fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <text x="130" y="72" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Geometric freedom through additive manufacturing</text>
                </g>
                {/* Design space dots */}
                <g transform="translate(200, 60)" className="text-foreground/20">
                  {[20,45,70,95,120].map(x => [20,45,70,95,120].map(y => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="currentColor" />
                  )))}
                </g>
                <g transform="translate(200, 60)">
                  <circle cx="70" cy="70" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/60" />
                  <text x="82" y="68" fontSize="9" fill="currentColor" className="text-muted-foreground">?</text>
                  <text x="70" y="150" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Vast design spaces</text>
                </g>
              </svg>
            </div>
          </div>

          {/* STAVE V — From Geometric Freedom to Design Intelligence */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="bg-muted/30 flex items-center justify-center p-8 sm:p-10 min-h-[300px]">
              <div className="h-48 w-full max-w-[340px] bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                <img
                  src="stave5-research.png"
                  alt="Composite of research outputs: geometry-conditioned surrogates, Bayesian optimisation landscapes, variational autoencoders for shape representation, and generative design of reactor cross-sections"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center">
                  <p className="text-muted-foreground text-center px-4 text-sm">
                    Research Figure
                    <br />
                    <span className="text-xs">(To be added)</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave V</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">From Geometric Freedom to Design Intelligence</h2>
              <p className="text-sm text-foreground leading-relaxed max-w-[460px]">
                This is where Computational Design Intelligence begins. Our research brings together four interconnected themes to discover geometries that deliberately orchestrate physical processes.
              </p>
            </div>
          </div>

          {/* STAVE V border bottom */}
          <div className="border-t border-border" />
        </div>

        {/* Four Themes */}
        <div className="py-12 sm:py-16 max-w-3xl mx-auto">
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1 text-center">Our Research</p>
          <h2 className="text-xl sm:text-2xl font-bold text-primary mb-3 text-center leading-tight">Four Themes</h2>
          <p className="text-sm text-muted-foreground text-center max-w-xl mx-auto mb-8 leading-relaxed">
            From controlling turbulent mixing within a reactor to influencing the formation of nanoparticles, we seek to establish geometry as a powerful means of engineering physical behaviour.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                num: "I",
                title: "Geometry-Aware Scientific Machine Learning",
                desc: "Learning how geometry influences complex physical behaviour — building surrogate models that generalise predictions across geometric variation."
              },
              {
                num: "II",
                title: "Design Space Exploration and Optimisation",
                desc: "Discovering high-performing designs within vast geometric landscapes using probabilistic methods and multi-fidelity modelling."
              },
              {
                num: "III",
                title: "Generative and Inverse Design",
                desc: "Creating geometries beyond conventional parameterisations and human intuition through learned geometric representations."
              },
              {
                num: "IV",
                title: "Multiscale and Multiphysics Modelling",
                desc: "Understanding how geometry shapes physical and physicochemical processes across scales, from reactor-scale flow to nanoscale product attributes."
              }
            ].map((theme) => (
              <div key={theme.num} className="bg-card rounded-lg border border-border p-5 hover:border-muted-foreground/30 transition-colors">
                <div className="text-2xl font-bold text-border leading-none mb-2">{theme.num}</div>
                <h3 className="text-sm font-semibold text-primary mb-2 leading-snug">{theme.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{theme.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing */}
        <div className="text-center pb-12">
          <p className="text-base sm:text-lg font-medium italic text-foreground max-w-xl mx-auto leading-snug">
            From understanding the physics of shape to discovering shapes that engineer physics.
          </p>
          <p className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-muted-foreground mt-3">
            Computational Design Intelligence
          </p>
        </div>
      </div>
    </section>
  );
};

export default DesignStory;
