import { useState, useEffect } from "react";
import { PROJECTS_DATA, TEAM_DOSSIERS } from "./data";
import { Project } from "./types";
import { motion } from "motion/react";
import { ChevronRight, Database, Disc, Settings, Cpu, Layers, HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";
import Header from "./components/Header";
import InteractiveViewer from "./components/InteractiveViewer";
import CustomAssemblyLab from "./components/CustomAssemblyLab";
import ConsultationPortal from "./components/ConsultationPortal";

export default function App() {
  const [activeView, setActiveView] = useState<string>("OVERVIEW");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS_DATA[0]);
  const [isDossierOpen, setIsDossierOpen] = useState<boolean>(false);
  const [selectedDossierProject, setSelectedDossierProject] = useState<Project | null>(null);

  // Scroll to coordinates nicely if view swaps
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeView]);

  // Handle launched simulation directly from detail drawer
  const handleLaunchSimulation = (proj: Project) => {
    setActiveProject(proj);
    setIsDossierOpen(false);
    setActiveView("SIMULATOR");
  };

  // Open specific project's dossier
  const handleOpenDossier = (proj: Project) => {
    setSelectedDossierProject(proj);
    setIsDossierOpen(true);
  };

  // Search logic filter
  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    const term = searchTerm.toLowerCase();
    return (
      proj.title.toLowerCase().includes(term) ||
      proj.subtitle.toLowerCase().includes(term) ||
      proj.category.toLowerCase().includes(term) ||
      proj.specs.coating.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-white text-ink-primary flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* Structural sticky top application bar */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        onSearch={setSearchTerm}
        projectsCount={PROJECTS_DATA.length}
      />

      {/* Main Container Workspace */}
      <main className="flex-1 pt-16 flex flex-col">
        {activeView === "OVERVIEW" && (
          <div id="overview_view" className="flex flex-col animate-fade-in">
            {/* 1. Hero Banner Module */}
            <section className="bg-surface-dark text-white min-h-[580px] flex items-center relative overflow-hidden">
              <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="lg:col-span-7 flex flex-col justify-center"
                >
                  <p className="text-[11px] tracking-[0.25em] font-mono text-primary uppercase mb-4 font-bold">
                    SYSTEMS SPECIFICATION DOSSIER
                  </p>
                  <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.05] mb-6">
                    PRECISION &<br />PERFORMANCE
                  </h1>
                  <p className="font-sans font-light text-zinc-300 text-sm md:text-base leading-relaxed max-w-xl mb-8">
                    A technical showcase of computational fluid dynamics, aerospace-grade machining, and high-performance automotive componentry engineered to uncompromising standards.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      id="hero-view-projects-btn"
                      onClick={() => {
                        const projectsEl = document.getElementById("portfolio-selects");
                        if (projectsEl) {
                          projectsEl.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="bg-primary hover:bg-primary-hover text-white font-bold py-4 px-8 uppercase tracking-widest text-[11px] transition-all duration-200 active:scale-[0.98] outline-none"
                    >
                      View Projects
                    </button>
                    <button
                      onClick={() => setActiveView("SIMULATOR")}
                      className="border border-zinc-600 hover:border-white hover:bg-slate-800 text-white font-bold py-4 px-8 uppercase tracking-widest text-[11px] transition-all duration-200 active:scale-[0.98] outline-none"
                    >
                      Load Simulator
                    </button>
                  </div>
                </motion.div>

                {/* Right Hero Interactive Mock Image CAD */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-span-5 flex items-center justify-center relative"
                >
                  <img
                    alt="Mechanical planetary gear render"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe-H3o2CjHbLBbBZeOyXwFLzD8lf4F3eL3dnCECOif7VmyaP1bXJkB4jVvk18wd1IMlL7y5dW_o-6IvmBU5oYhSxdppxdBs1VEjQdiBXjIK1AyN6brka11qL5cvmpC-GmUYp9bAr-T5xseDPPYSH5N77xBfRj70vQ5gl7wjlf_18Vg2t5RshVY4jc4PylrL1tQvZOmgJpffeYIA3VxtV2wKAFuWI7cFbcKKUupAeYsBWywJ103X7zG9hS7HJAiqRzJaJzGlR72HQ"
                    className="w-full max-w-[420px] h-auto object-contain mix-blend-lighten opacity-95 drop-shadow-2xl border-0"
                  />
                  
                  {/* Fine CAD technical blueprint corner coordinates */}
                  <div className="absolute top-0 right-0 font-mono text-[9px] text-zinc-500 uppercase">
                    MODEL ID: PLNT-GR-X1
                  </div>
                  <div className="absolute bottom-0 left-0 font-mono text-[9px] text-zinc-500 uppercase">
                    COORD: [254.91, -78.4, 12.0]
                  </div>
                </motion.div>
              </div>

              {/* Atmospheric Background glow */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle at 75% 55%, #0051ae 0%, transparent 65%)"
                }}
              ></div>
            </section>

            {/* 2. Architectural Metrics Grid */}
            <section className="bg-white py-16 border-b border-hairline">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-t border-hairline">
                  {/* Metric 1 */}
                  <div className="p-8 border-r border-b border-hairline group hover:bg-zinc-50 transition-colors duration-200">
                    <p className="font-mono text-[10px] text-secondary tracking-[0.15em] font-bold mb-3 uppercase">
                      EXPERIENCE
                    </p>
                    <h3 className="font-sans text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-2">15+</h3>
                    <p className="font-sans font-light text-xs text-zinc-500 leading-normal">
                      Years of Tier-1 ISO-certified engineering and CFD analytics.
                    </p>
                  </div>

                  {/* Metric 2 */}
                  <div className="p-8 border-r border-b border-hairline group hover:bg-zinc-50 transition-colors duration-200">
                    <p className="font-mono text-[10px] text-secondary tracking-[0.15em] font-bold mb-3 uppercase">
                      ACCURACY
                    </p>
                    <h3 className="font-sans text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-2">99.9%</h3>
                    <p className="font-sans font-light text-xs text-zinc-500 leading-normal">
                      Sub-micron tolerance class manufacturing precision.
                    </p>
                  </div>

                  {/* Metric 3 */}
                  <div className="p-8 border-r border-b border-hairline group hover:bg-zinc-50 transition-colors duration-200">
                    <p className="font-mono text-[10px] text-secondary tracking-[0.15em] font-bold mb-3 uppercase">
                      PROJECTS
                    </p>
                    <h3 className="font-sans text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-2">420</h3>
                    <p className="font-sans font-light text-xs text-zinc-500 leading-normal">
                      Commissioned technical archives and stress simulations.
                    </p>
                  </div>

                  {/* Metric 4 */}
                  <div className="p-8 border-r border-b border-hairline group hover:bg-zinc-50 transition-colors duration-200">
                    <p className="font-mono text-[10px] text-secondary tracking-[0.15em] font-bold mb-3 uppercase">
                      PATENTS
                    </p>
                    <h3 className="font-sans text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-2">18</h3>
                    <p className="font-sans font-light text-xs text-zinc-500 leading-normal">
                      Proprietary alloys and high-heat mechanical designs.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Featured Projects Showcase */}
            <section id="portfolio-selects" className="bg-zinc-50 py-20 border-b border-hairline">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                  <div>
                    <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-[0.2em] mb-2">
                      PORTFOLIO SELECTS
                    </p>
                    <h2 className="font-sans text-2xl md:text-3.5xl font-bold tracking-tight text-ink-primary uppercase inline-block">
                      {searchTerm ? "FILTERED ENGINEERING ARCHIVES" : "FEATURED PROJECTS"}
                    </h2>
                  </div>

                  <div>
                    <span className="font-mono text-xs text-secondary bg-white border border-hairline px-3 py-1.5 uppercase">
                      MATCHING: {filteredProjects.length} DOSSIERS
                    </span>
                  </div>
                </div>

                {filteredProjects.length === 0 ? (
                  <div className="bg-white border border-hairline p-12 text-center font-sans tracking-wide">
                    <p className="text-sm font-bold text-ink-primary mb-1 uppercase">NO ALY MATCHED YOUR QUERY</p>
                    <p className="text-zinc-500 text-xs font-light mb-6">
                      We didn't find any blueprints matching "{searchTerm}". Please clear your query.
                    </p>
                    <button
                      onClick={() => setSearchTerm("")}
                      className="bg-primary hover:bg-primary-hover text-white text-[11px] font-bold uppercase transition-all tracking-widest py-3 px-6"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {filteredProjects.map((proj) => (
                      <div
                        key={proj.id}
                        id={`project-${proj.id}`}
                        onClick={() => handleOpenDossier(proj)}
                        className="group bg-white border border-hairline p-6 md:p-8 cursor-pointer hover:border-primary transition-all duration-300"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                          {/* Info Column */}
                          <div className="lg:col-span-7 space-y-4">
                            <span className="font-mono text-[10px] font-bold text-primary uppercase tracking-widest">
                              {proj.category}
                            </span>
                            <h3 className="font-sans text-2xl font-bold text-ink-primary uppercase tracking-tight">
                              {proj.title}
                            </h3>
                            <p className="font-sans font-light text-zinc-650 text-sm leading-relaxed mb-6">
                              {proj.description}
                            </p>

                            <div className="flex flex-wrap gap-x-8 gap-y-4">
                              <div className="font-mono text-xs">
                                <span className="text-zinc-400 uppercase">TOLERANCE:</span>
                                <span className="font-bold text-zinc-800 ml-2">{proj.specs.tolerance}</span>
                              </div>
                              <div className="font-mono text-xs">
                                <span className="text-zinc-400 uppercase">COATING:</span>
                                <span className="font-bold text-zinc-800 ml-2">{proj.specs.coating.split(" ")[0]}</span>
                              </div>
                            </div>

                            <div className="pt-2">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenDossier(proj);
                                }}
                                className="font-mono text-[11px] font-bold text-primary hover:text-primary-hover transition-all tracking-[0.1em] inline-flex items-center gap-1 uppercase"
                              >
                                LEARN MORE <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                              </button>
                            </div>
                          </div>

                          {/* Image box with grayscale-to-color hovered transition */}
                          <div className="lg:col-span-5 aspect-[16/10] bg-zinc-50 border border-hairline overflow-hidden p-6 flex items-center justify-center relative">
                            <img
                              alt={proj.title}
                              src={proj.imageUrl}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-[1.02]"
                            />
                            {/* Visual tag */}
                            <span className="absolute bottom-4 right-4 bg-surface-dark text-white font-mono text-[9px] px-2.5 py-1 uppercase tracking-wider">
                              VIEW DOSSIER
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 4. Active Engineering Team Dossiers Section */}
            <section className="bg-white py-20 border-b border-hairline">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="text-center md:text-left max-w-xl mb-12">
                  <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-[0.2em] mb-2">
                    RECOGNIZED BOARD
                  </p>
                  <h2 className="font-sans text-2xl md:text-3.5xl font-bold tracking-tight text-ink-primary uppercase">
                    METALLURGICAL EXPERT BOARD
                  </h2>
                  <p className="font-sans font-light text-xs text-zinc-500 leading-normal mt-2">
                    Our team brings combined decades of experience on Formula 1 powerunits, aerospace composites integration, and NASA lunar propulsion thermal barriers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TEAM_DOSSIERS.map((expert, idx) => (
                    <div key={idx} className="border border-hairline p-6 bg-zinc-50 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-zinc-400 text-[10px] uppercase mb-1">0{idx+1} // {expert.role.toUpperCase()}</p>
                        <h4 className="font-sans font-bold text-base text-ink-primary uppercase tracking-tight mb-2">
                          {expert.name}
                        </h4>
                        <p className="font-mono text-[11px] text-primary">{expert.speciality}</p>
                      </div>

                      <div className="border-t border-hairline pt-4 mt-6">
                        <p className="font-mono text-[9px] text-zinc-450 uppercase tracking-wider">PRIOR STATION:</p>
                        <p className="font-sans text-xs text-zinc-650 mt-0.5">{expert.background}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. CTA Band Section */}
            <section className="bg-surface-dark py-20 text-white relative overflow-hidden">
              <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 relative z-10">
                <div>
                  <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-tight uppercase">
                    Ready to Engineer the Future?
                  </h2>
                  <p className="font-sans font-light text-zinc-450 text-xs md:text-sm mt-1 max-w-xl">
                    Configure thermodynamic thresholds with our metallurgy specialists or commission structural audits today.
                  </p>
                </div>
                <button
                  id="cta-initiate-consultation-btn"
                  onClick={() => setActiveView("CONSULTATION")}
                  className="border border-zinc-600 hover:border-white text-white hover:bg-slate-800 font-bold py-4 px-10 transition-all duration-200 uppercase tracking-widest text-xs active:scale-[0.98]"
                >
                  Initiate Consultation
                </button>
              </div>
            </section>
          </div>
        )}

        {/* CAD finite element strain stress simulator workspace */}
        {activeView === "SIMULATOR" && (
          <div className="py-8 md:py-12 bg-zinc-50 border-b border-hairline flex-1">
            <div className="max-w-[1440px] mx-auto px-4 md:px-12">
              <InteractiveViewer initialProject={activeProject} />
            </div>
          </div>
        )}

        {/* Blueprint customized dimensional configuration Lab */}
        {activeView === "BLUEPRINT_LAB" && (
          <div className="py-8 md:py-12 bg-zinc-50 border-b border-hairline flex-1">
            <div className="max-w-[1440px] mx-auto px-4 md:px-12">
              <CustomAssemblyLab />
            </div>
          </div>
        )}

        {/* ISO Standard qualification commission workbench */}
        {activeView === "CONSULTATION" && (
          <div className="py-8 md:py-12 bg-zinc-50 border-b border-hairline flex-1">
            <div className="max-w-[1440px] mx-auto px-4 md:px-12">
              <ConsultationPortal />
            </div>
          </div>
        )}
      </main>

      {/* Global Dossier slide-out detailed report Modal */}
      {isDossierOpen && selectedDossierProject && (
        <div className="relative z-50">
          <DossierDrawer
            project={selectedDossierProject}
            onClose={() => setIsDossierOpen(false)}
            onLaunchSimulation={handleLaunchSimulation}
          />
        </div>
      )}

      {/* Structured Footer Block */}
      <footer className="bg-zinc-100 py-12 border-t border-hairline">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-mono text-xs font-bold text-ink-primary uppercase tracking-[0.15em] mb-1">
              PRECISION MANUFACTURING GATEWAY
            </span>
            <p className="font-sans text-[11px] text-zinc-500 uppercase">
              © 2026 PRECISION ENGINEERING. ALL RIGHTS RESERVED. AS9100/ISO9001 COMPLIANCE PORTAL.
            </p>
          </div>

          <nav id="footer-nav" className="flex flex-wrap justify-center gap-6">
            <button
              onClick={() => setActiveView("OVERVIEW")}
              className="font-sans text-[11px] text-secondary hover:text-primary transition-colors font-medium uppercase"
            >
              Projects
            </button>
            <button
              onClick={() => setActiveView("SIMULATOR")}
              className="font-sans text-[11px] text-secondary hover:text-primary transition-colors font-medium uppercase"
            >
              Stress Simulator
            </button>
            <button
              onClick={() => setActiveView("BLUEPRINT_LAB")}
              className="font-sans text-[11px] text-secondary hover:text-primary transition-colors font-medium uppercase"
            >
              Assembly Lab
            </button>
            <button
              onClick={() => setActiveView("CONSULTATION")}
              className="font-sans text-[11px] text-secondary hover:text-primary transition-colors font-medium uppercase"
            >
              Consultation
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}

// Side Drawers / Dossier Drawer component definition inside App file or separate file
import DossierDrawer from "./components/DossierDrawer";
