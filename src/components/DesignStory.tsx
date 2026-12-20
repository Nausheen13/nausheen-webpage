import { Link } from 'react-router-dom';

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
            <div className="bg-muted/30 p-3 sm:p-4 flex flex-col gap-1">
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <img src="nature-1.jpg" alt="Nautilus shell" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Nautilus shell</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Chris 73 / Wikimedia Commons, 2004 · CC BY-SA 3.0</p>
                </div>
                <div>
                  <img src="nature-2.jpg" alt="Branching bronchial tree" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Branching bronchial tree</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">D. H. Tompsett, 1954 · Science Museum Group · CC BY-NC-SA 4.0</p>
                </div>
              </div>
              <div>
                <img src="nature-3.jpg" alt="Lightweight avian bones" className="w-full h-auto rounded-sm" />
                <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Lightweight avian bones</p>
                <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Burton, Benson &amp; Field, 2023 · Fig. 4d–f (cropped) · CC BY 4.0</p>
              </div>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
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
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 order-2 lg:order-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave II</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">From Observation to Intuition</h2>
              <p className="text-sm text-foreground leading-relaxed mb-3 max-w-[460px]">
                Humans recognised this relationship long before they could describe it mathematically. The curvature of a vessel changes how liquid pours. The bore of a flute determines its voice.
              </p>
              <p className="text-sm text-foreground leading-relaxed max-w-[460px]">
                Through centuries of craftsmanship and experimentation, people learned to manipulate geometry to achieve desired outcomes — often without understanding the underlying physics, but always guided by the conviction that getting the shape right was the key to getting the function right.
              </p>
            </div>
            <div className="bg-muted/30 p-3 sm:p-4 flex flex-col gap-1 order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <img src="craft-1.jpg" alt="Ewer vessel" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">The geometry of a vessel</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Ewer, 9th–10th c. · The Met, Rogers Fund, 1940 · Public domain</p>
                </div>
                <div>
                  <img src="craft-2.jpg" alt="Animal-spouted pitcher" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Shaping the outlet</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Animal-Spouted Pitcher, 9th–10th c. · The Met · Public domain</p>
                </div>
              </div>
              <div>
                <img src="craft-3.jpg" alt="Indian flute" className="w-full h-auto rounded-sm" />
                <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">The geometry of sound</p>
                <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Flute, India, late 19th c. · The Met, Crosby Brown Collection, 1889 · Public domain</p>
              </div>
            </div>
          </div>

          {/* STAVE III — When Geometry Became Science */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="bg-muted/30 p-3 sm:p-4 flex flex-col gap-1">
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <img src="science-1.jpg" alt="Chladni patterns" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Geometry and resonance</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">E. Chladni, 1787 · ETH Library Zurich · Public domain</p>
                </div>
                <div>
                  <img src="science-2.jpg" alt="D'Arcy Thompson biological forms" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Geometry and biological form</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">D'Arcy Thompson, 1917 · On Growth and Form · Public domain</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <img src="science-3.jpg" alt="Taylor vortices" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Geometry and fluid motion</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Taylor (1923) · Photo: Jürgen Wagner (1992) · CC BY-SA 4.0</p>
                </div>
                <div>
                  <img src="science-4.jpg" alt="Dean vortices simulation" className="w-full h-auto rounded-sm" />
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5 leading-tight">Curvature-driven secondary flow</p>
                  <p className="text-[0.5rem] text-muted-foreground/70 leading-tight">Dean (1927–28) · Savage, Basha et al. (2024) · CC BY 4.0</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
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
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 order-2 lg:order-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave IV</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">A New Era of Geometric Freedom</h2>
              <p className="text-sm text-foreground leading-relaxed mb-3 max-w-[460px]">
                Advances in additive manufacturing and computational modelling have opened unprecedented possibilities for engineering design. We can now create intricate reactor geometries — complex coil paths, varying cross-sections, internal features — that were previously impossible to manufacture.
              </p>
              <p className="text-sm text-foreground leading-relaxed max-w-[460px]">
                Yet the ability to manufacture a geometry does not mean we know which geometry to manufacture. The design spaces are vast, the underlying physics is complex, and evaluating every conceivable configuration is computationally prohibitive.
              </p>
            </div>
            <div className="bg-muted/30 flex items-center justify-center p-2 order-1 lg:order-2">
              <svg className="w-full max-w-[340px]" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                {/* Complex coiled reactor */}
                <g transform="translate(50, 30)">
                  <path d="M40,30 C60,20 80,30 90,50 C100,70 90,90 70,100 C50,110 30,100 20,80 C10,60 20,40 40,30"
                    fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground/60" />
                  <path d="M45,50 C55,45 70,50 75,60 C80,70 75,82 65,87 C55,92 42,87 37,77 C32,67 37,55 45,50"
                    fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/40" />
                  <ellipse cx="40" cy="30" rx="8" ry="5" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                  <ellipse cx="90" cy="50" rx="10" ry="6" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                  <ellipse cx="20" cy="80" rx="6" ry="8" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-muted-foreground/40" />
                </g>
                {/* Cross-sections */}
                <g transform="translate(50, 190)">
                  <circle cx="30" cy="30" r="20" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <ellipse cx="100" cy="30" rx="25" ry="15" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <path d="M170,10 L175,22 L188,22 L178,30 L182,43 L170,36 L158,43 L162,30 L152,22 L165,22Z"
                    fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <path d="M230,10 L230,50 C250,50 260,35 260,30 C260,25 250,10 230,10Z"
                    fill="none" stroke="currentColor" strokeWidth="1.2" className="text-foreground/50" />
                  <text x="130" y="72" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Geometric freedom through additive manufacturing</text>
                </g>
                {/* Design space dots */}
                <g transform="translate(200, 30)" className="text-foreground/20">
                  {[20,45,70,95,120].map(x => [20,45,70,95,120].map(y => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="currentColor" />
                  )))}
                </g>
                <g transform="translate(200, 30)">
                  <circle cx="70" cy="70" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/60" />
                  <text x="82" y="68" fontSize="9" fill="currentColor" className="text-muted-foreground">?</text>
                  <text x="70" y="150" textAnchor="middle" fontSize="9" fill="currentColor" className="text-muted-foreground">Vast design spaces</text>
                </g>
              </svg>
            </div>
          </div>

          {/* STAVE V — From Geometric Freedom to Design Intelligence */}
          <div className="grid lg:grid-cols-2 border-t border-border">
            <div className="bg-muted/30 flex items-center justify-center p-2">
              <img
                src="stave5-research.png"
                alt="Composite of research outputs: geometry-conditioned surrogates, Bayesian optimisation landscapes, variational autoencoders for shape representation, and generative design of reactor cross-sections"
                className="w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-muted-foreground mb-1">Stave V</p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 leading-tight">From Geometric Freedom to Design Intelligence</h2>
              <p className="text-sm text-foreground leading-relaxed mb-4 max-w-[460px]">
                This is where Computational Design Intelligence begins. Our research brings together four interconnected themes to discover geometries that deliberately orchestrate physical processes.
              </p>
              <Link
                to="/research"
                className="inline-flex items-center text-sm font-medium text-accent hover:underline transition-colors"
              >
                Explore our research themes →
              </Link>
            </div>
          </div>

          {/* STAVE V border bottom */}
          <div className="border-t border-border" />
        </div>

        {/* Closing */}
        <div className="text-center py-12">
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
