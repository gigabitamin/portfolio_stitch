import { Project, MaterialSpec } from "../types";
import { X, CheckCircle2, ChevronRight, BarChart2, ShieldAlert, Cpu } from "lucide-react";

interface DossierDrawerProps {
  project: Project;
  onClose: () => void;
  onLaunchSimulation: (project: Project) => void;
}

export default function DossierDrawer({ project, onClose, onLaunchSimulation }: DossierDrawerProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex justify-end animate-fade-in" onClick={onClose}>
      <div
        id="dossier-panel"
        className="w-full max-w-2xl bg-white h-full border-l border-hairline overflow-y-auto relative animate-slide-in flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Sticky Top Header */}
        <div className="p-6 md:p-8 border-b border-hairline bg-surface-dark text-white flex justify-between items-center sticky top-0 z-10">
          <div>
            <p className="text-[10px] tracking-[0.2em] font-sans font-bold text-primary bg-white inline-block px-2 py-0.5 uppercase mb-2">
              TECHNICAL DOSSIER
            </p>
            <h3 className="font-sans text-xl md:text-2xl font-bold uppercase tracking-tight">{project.title}</h3>
            <p className="font-sans font-light text-xs text-zinc-300 mt-1">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white hover:bg-slate-800 p-2 border border-slate-700 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Container */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Main detailed description */}
          <div>
            <p className="font-sans text-[11px] font-bold tracking-[0.1em] text-primary uppercase mb-2">ARCHIVE STATUS</p>
            <p className="text-zinc-800 font-sans font-normal text-sm leading-relaxed mb-4">
              {project.description}
            </p>
            <p className="text-zinc-600 font-sans font-light text-xs leading-relaxed border-l-2 border-primary pl-4 py-1 italic bg-zinc-50">
              {project.detailedDescription}
            </p>
          </div>

          {/* Precision Specifications Matrix Column */}
          <div className="border border-hairline bg-zinc-50 p-6 space-y-4">
            <h4 className="font-sans text-xs font-bold text-zinc-900 tracking-wider uppercase border-b border-hairline pb-2 flex items-center gap-2">
              <CheckCircle2 size={13} className="text-primary" /> MACHINING MANUFACTURING DATUMS
            </h4>
            
            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <div className="bg-white border border-hairline p-3">
                <p className="text-[9px] text-zinc-500 uppercase">TOLERANCING LEVEL</p>
                <p className="font-bold text-zinc-800 mt-1">{project.specs.tolerance}</p>
              </div>
              <div className="bg-white border border-hairline p-3">
                <p className="text-[9px] text-zinc-500 uppercase">SURFACE ROUGHNESS</p>
                <p className="font-bold text-zinc-800 mt-1">{project.specs.roughness}</p>
              </div>
              <div className="bg-white border border-hairline p-3">
                <p className="text-[9px] text-zinc-500 uppercase">PASSIVATION / COATING</p>
                <p className="font-bold text-zinc-800 mt-1">{project.specs.coating}</p>
              </div>
              <div className="bg-white border border-hairline p-3">
                <p className="text-[9px] text-zinc-500 uppercase">QUALITY STANDARD</p>
                <p className="font-bold text-zinc-800 mt-1">{project.specs.qualityGrade}</p>
              </div>
            </div>
          </div>

          {/* Compare Tested Alloys Section */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-bold text-zinc-900 tracking-wider uppercase border-b border-hairline pb-2 flex items-center gap-2">
              <BarChart2 size={13} className="text-primary" /> ALLOY COMPOSITION METRICS
            </h4>

            <div className="space-y-4 font-sans text-xs">
              {project.materials.map((m: MaterialSpec) => (
                <div key={m.name} className="border border-hairline px-4 py-3 bg-white hover:border-zinc-400 transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-zinc-900">{m.name}</span>
                    <span className="font-mono text-[10px] text-zinc-500 bg-zinc-100 px-2 py-0.5">
                      ρ = {m.density} g/cm³
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 font-mono text-[10px]">
                    <div>
                      <p className="text-zinc-400">YIELD STRENGTH</p>
                      <div className="w-full bg-zinc-100 h-1.5 mt-1">
                        <div className="bg-primary h-full" style={{ width: `${Math.min(100, m.yieldStrength / 12)}%` }}></div>
                      </div>
                      <p className="font-bold text-zinc-700 mt-1">{m.yieldStrength} MPa</p>
                    </div>

                    <div>
                      <p className="text-zinc-400">ELASTIC MODULUS</p>
                      <div className="w-full bg-zinc-100 h-1.5 mt-1">
                        <div className="bg-cyan-600 h-full" style={{ width: `${Math.min(100, m.elasticModulus / 2.5)}%` }}></div>
                      </div>
                      <p className="font-bold text-zinc-700 mt-1">{m.elasticModulus} GPa</p>
                    </div>

                    <div>
                      <p className="text-zinc-400">THERMAL KINETICS</p>
                      <div className="w-full bg-zinc-100 h-1.5 mt-1">
                        <div className="bg-amber-600 h-full" style={{ width: `${Math.min(100, m.thermalConductivity)}%` }}></div>
                      </div>
                      <p className="font-bold text-zinc-700 mt-1">{m.thermalConductivity} W/mK</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Metrics grid summary */}
          <div className="space-y-3">
            <h4 className="font-sans text-xs font-bold text-zinc-900 tracking-wider uppercase border-b border-hairline pb-2 flex items-center gap-2">
              <ShieldAlert size={13} className="text-primary" /> CERTIFIED PERFORMANCE THRESHOLDS
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 border-l border-t border-hairline">
              {project.metrics.map((m) => (
                <div key={m.label} className="p-4 border-r border-b border-hairline bg-white text-center">
                  <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase leading-none mb-1">{m.label}</p>
                  <p className="font-sans font-bold text-lg text-primary leading-tight">{m.value}</p>
                  <p className="text-[9px] text-zinc-500 font-light leading-none mt-1">{m.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Actions - Fixed to Bottom */}
        <div className="p-6 md:p-8 border-t border-hairline bg-zinc-50 flex gap-3">
          <button
            onClick={() => onLaunchSimulation(project)}
            className="flex-1 bg-primary hover:bg-primary-hover text-white py-4 font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
          >
            <Cpu size={13} /> Launch CAD FEA Stress Solver
          </button>
          
          <button
            onClick={onClose}
            className="px-6 border border-hairline bg-white hover:bg-zinc-100 text-ink-primary font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
}
