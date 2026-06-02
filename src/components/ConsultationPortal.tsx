import { useState } from "react";
import { ALLOYS } from "../data";
import { FileText, ClipboardCheck, Sparkles, Send, ShieldCheck, Layers, FileSignature } from "lucide-react";

export default function ConsultationPortal() {
  // Inputs
  const [industry, setIndustry] = useState("AEROSPACE");
  const [complianceTier, setComplianceTier] = useState("AS9100 Rev D (Aerospace Class-1)");
  const [maxTemp, setMaxTemp] = useState(850); // °C
  const [peakLoad, setPeakLoad] = useState(150); // kN
  const [fatigueCycles, setFatigueCycles] = useState("10^7 (High Cycle Fatigue)");
  const [customBrief, setCustomBrief] = useState(
    "Thermal protection shield nodes for auxiliary thrusters requiring zero thermal degradation at high altitudes."
  );

  const [isLoading, setIsLoading] = useState(false);
  const [generatedSow, setGeneratedSow] = useState<any | null>(null);

  // Suggested Material optimization logic based on input parameters
  const calculateOptimizedProcess = () => {
    setIsLoading(true);

    setTimeout(() => {
      let alloyCandidate = ALLOYS[0]; // Ti default
      let heatTreatment = "Vacuum Double-Anneal stress stabilization";
      let recommendedCoating = "PVD Amorphous TiN (Titanium Nitride) Shell";
      let processSteps = [
        "Computational Fluid FEA Modeling of Stress Heatspots",
        "5-Axis CNC Precision Roughing from single-grain Billet",
        "Ultra-High Vacuum High-Temperature Stress Relief Baking",
        "Sub-Micron Laser CMM Quality Clearance Inspection"
      ];
      let estimationWeeks = 4;

      // Adjust based on thermodynamics and stress parameters
      if (maxTemp > 1000) {
        // Must use Inconel or Nickel Alloys
        alloyCandidate = ALLOYS[1]; // Inconel 718
        heatTreatment = "Solute Treatment with Double-Age Hardening Matrix";
        recommendedCoating = "Yttria-Stabilized Zirconia (YSZ) Thermal Barrier Coating";
        processSteps.splice(2, 0, "Selective Thermal-Plasma Barrier coating deposition");
        estimationWeeks += 2;
      } else if (industry === "AUTOMOTIVE" || maxTemp < 200) {
        if (peakLoad > 180) {
          alloyCandidate = ALLOYS[4]; // Duplex steel
          heatTreatment = "Solution Annealing & Water Quenching";
          recommendedCoating = "DLC (Diamond-Like Carbon) Low Friction Barrier";
        } else {
          alloyCandidate = ALLOYS[3]; // Aluminum 7075
          heatTreatment = "T6 Temper artificial aging stabilization";
          recommendedCoating = "Type III Hardcoat Anodizing with PTFE Matrix";
        }
      } else if (industry === "NUCLEAR" || industry === "ENERGY") {
        alloyCandidate = ALLOYS[4]; // Duplex steel
        heatTreatment = "Beta-annealed structural recrystallization";
        recommendedCoating = "Refractory Passivation Oxide Seal";
        estimationWeeks += 1;
      }

      setGeneratedSow({
        alloy: alloyCandidate,
        heatTreatment,
        recommendedCoating,
        processSteps,
        timelineWeeks: estimationWeeks,
        projectUid: `PRJ-${Math.floor(100000 + Math.random() * 900000)}`,
        certificationFee: Math.round((2500 + peakLoad * 12 + maxTemp * 4) * 100) / 100
      });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div id="consultation_panel" className="bg-white border border-hairline relative">
      {/* Header Panel */}
      <div className="bg-surface-dark text-white p-6 md:p-8 border-b border-hairline">
        <div>
          <span className="text-[10px] tracking-[0.15em] font-sans font-bold text-primary bg-white inline-block px-2 py-0.5 uppercase mb-3">
            CONSULTATION LAB
          </span>
          <h2 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight">
            ENGINEERING FEASIBILITY COMMISSION
          </h2>
          <p className="font-sans font-light text-xs text-slate-300 mt-1 max-w-2xl">
            Register compliance criterions and mechanical payloads. Our calculation matrix compiles tailored manufacturing protocols, metallurgical alloys, and estimated Delivery lead times.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Parameters Entry Form */}
        <div className="lg:col-span-6 p-6 md:p-8 border-r border-hairline space-y-6">
          <p className="text-[11px] font-sans font-bold tracking-[0.1em] text-primary uppercase mb-2">
            REGULATORY COMPLIANCE CRITERION
          </p>

          <div className="space-y-4 font-sans text-xs">
            {/* Target Industry Section */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-zinc-600 uppercase mb-2">Target Industry Sector</label>
                <select
                  id="consultation-industry-select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-white border border-hairline p-2.5 focus:border-primary focus:outline-none font-sans"
                >
                  <option value="AEROSPACE">AEROSPACE & PROPULSION</option>
                  <option value="AUTOMOTIVE">AUTOMOTIVE / PERFORMANCE</option>
                  <option value="DEFENSE">DEFENSE & MARINE RIGS</option>
                  <option value="NUCLEAR">NUCLEAR & SPECIAL ENERGIES</option>
                  <option value="BIOMEDICAL">BIOMEDICAL / SUPERALLOYS</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-600 uppercase mb-2">Compliance Certification Tier</label>
                <select
                  id="consultation-compliance-select"
                  value={complianceTier}
                  onChange={(e) => setComplianceTier(e.target.value)}
                  className="w-full bg-white border border-hairline p-2.5 focus:border-primary focus:outline-none"
                >
                  <option value="AS9100 Rev D (Aerospace Class-1)">AS9100 Aerospace Class D</option>
                  <option value="IATF 16949 (Automotive Quality)">IATF16949 Automotive Quality</option>
                  <option value="DOD-STD Compliance (Mil-Spec Heavy)">DOD-STD Mil-Spec Class I</option>
                  <option value="ISO 13485 (Biomedical standard)">ISO13485 Biomedical FDA</option>
                  <option value="ISO 9001 (Commercial Tier-2)">ISO9001 Commercial Standard</option>
                </select>
              </div>
            </div>

            {/* Operating limits */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-[10px] font-bold text-zinc-600 mb-1">
                  <span>MAX OPERATING TEMP</span>
                  <span className="font-mono text-primary font-bold">{maxTemp}°C</span>
                </div>
                <input
                  type="range"
                  min={-200}
                  max={1800}
                  value={maxTemp}
                  onChange={(e) => setMaxTemp(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between items-center text-[8px] font-mono text-zinc-400 mt-1">
                  <span>-200°C (Cryo)</span>
                  <span>1800°C (Rocket Blast)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-bold text-zinc-600 mb-1">
                  <span>PEAK AXIAL VECTOR LOAD</span>
                  <span className="font-mono text-primary font-bold">{peakLoad} kN</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={1000}
                  value={peakLoad}
                  onChange={(e) => setPeakLoad(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between items-center text-[8px] font-mono text-zinc-400 mt-1">
                  <span>5 kN</span>
                  <span>1000 kN (Heavy Press)</span>
                </div>
              </div>
            </div>

            {/* Fatigue Cycle expects */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-600 uppercase mb-2">Fatigue Life Cycles Threshold</label>
              <select
                id="consultation-fatigue-select"
                value={fatigueCycles}
                onChange={(e) => setFatigueCycles(e.target.value)}
                className="w-full bg-white border border-hairline p-2.5 focus:border-primary focus:outline-none"
              >
                <option value="10^4 (Low Cycle Strain Fatigue)">10^4 cycles (Low-Cycle / Structural Brackets)</option>
                <option value="10^6 (Standard Cyclic Operational Lifespan)">10^6 cycles (Medium-Cycle / Rotational shafts)</option>
                <option value="10^7 (High Cycle Fatigue limit)">10^7 cycles (High-Cycle / Rotor Hubs)</option>
                <option value="10^9 (Giga-Cycle Acoustic Vibration fatigue)">10^9 cycles (Infinite Limit / Fuel nozzles)</option>
              </select>
            </div>

            {/* Detail message area */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-600 uppercase mb-2">Engineering Briefing Specifications</label>
              <textarea
                id="consultation-brief-textarea"
                rows={4}
                value={customBrief}
                onChange={(e) => setCustomBrief(e.target.value)}
                placeholder="Detail geometry constraints, surrounding chemical corrosive elements, specific mass weight limits or delivery requirements."
                className="w-full bg-white border border-hairline p-3 font-sans text-xs focus:border-primary focus:outline-none resize-none leading-relaxed placeholder:text-zinc-400"
              />
            </div>
          </div>

          <button
            onClick={calculateOptimizedProcess}
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary-hover text-white py-4 font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-75 cursor-pointer rounded-none"
          >
            <ClipboardCheck size={14} />{" "}
            {isLoading ? "CALCULATING MANUFACTURING DATUM..." : "GENERATE FEASIBILITY BRIEF"}
          </button>
        </div>

        {/* Right Side: Generated SOW Spec Brief Document */}
        <div className="lg:col-span-6 bg-slate-50 p-6 md:p-8 flex items-center justify-center">
          {isLoading ? (
            <div className="text-center space-y-3 font-mono animate-pulse">
              <Sparkles size={24} className="text-primary mx-auto animate-spin" />
              <p className="text-xs font-bold text-zinc-800 uppercase">Compiling Feasibility Matrix...</p>
              <p className="text-[10px] text-zinc-400">Verifying material stress coefficients against AS9100 limits</p>
            </div>
          ) : generatedSow ? (
            <div
              id="feasibility-brief-sow"
              className="w-full bg-white border border-hairline p-6 shadow-sm font-sans relative hover:border-zinc-300 transition-all"
            >
              <div className="absolute top-4 right-4 text-[10px] font-mono text-zinc-400 border border-zinc-200 px-2 py-0.5">
                {generatedSow.projectUid}
              </div>

              {/* Document Header */}
              <div className="border-b-2 border-zinc-900 pb-3 mb-4">
                <p className="text-[9px] font-mono font-bold text-primary tracking-widest uppercase">PRECISION ENGINEERING CORE</p>
                <h3 className="text-sm font-bold text-zinc-950 uppercase flex items-center gap-1.5 mt-0.5">
                  <FileText size={14} className="text-zinc-800" /> MANUFACTURING BRIEF STATEMENT OF WORK
                </h3>
                <p className="text-[9px] font-mono text-zinc-500 mt-1">
                  COMPILED ON: {new Date().toLocaleDateString()} / COMPLIANCE: {complianceTier}
                </p>
              </div>

              {/* Document body */}
              <div className="space-y-4 text-xs font-sans text-zinc-800">
                {/* metallurgical node */}
                <div>
                  <h4 className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    [01] OPTIMIZED METALLURGICAL NODES
                  </h4>
                  <div className="bg-zinc-50 border border-zinc-200 p-3 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-zinc-900">{generatedSow.alloy.name}</p>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">Yield: {generatedSow.alloy.yieldStrength} MPa | Density: {generatedSow.alloy.density} g/cm³</p>
                    </div>
                    <span className="text-[9px] bg-sky-105 bg-blue-100 text-blue-800 font-mono font-bold px-2 py-0.5">
                      99.9% FIT
                    </span>
                  </div>
                </div>

                {/* Heat treatment and coatings */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <h4 className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                      [02] THERMAL STABILITY TREAT
                    </h4>
                    <p className="bg-zinc-50 border border-zinc-200 p-2 text-zinc-800 text-[11px] leading-tight font-medium rounded-none">
                      {generatedSow.heatTreatment}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                      [03] SURFACE PASSIVATION
                    </h4>
                    <p className="bg-zinc-50 border border-zinc-200 p-2 text-zinc-800 text-[11px] leading-tight font-medium rounded-none">
                      {generatedSow.recommendedCoating}
                    </p>
                  </div>
                </div>

                {/* Quality Steps list */}
                <div>
                  <h4 className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    [04] MANDATORY AS9100 FABRICATION SECURE STEPS
                  </h4>
                  <ul className="space-y-1 font-sans text-[11px] text-zinc-650">
                    {generatedSow.processSteps.map((step: string, i: number) => (
                      <li key={i} className="flex gap-2 items-start">
                        <span className="text-primary font-bold">✔</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Logistics */}
                <div className="grid grid-cols-2 gap-3 border-t border-zinc-200 pt-3">
                  <div>
                    <p className="font-mono text-[9px] font-bold text-zinc-400 uppercase font-light">FABRICATION LEADTIME</p>
                    <p className="text-sm font-bold text-zinc-900 mt-0.5">{generatedSow.timelineWeeks} Weeks</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-bold text-zinc-400 uppercase font-light">REGULATORY GATEWAY FEE</p>
                    <p className="text-sm font-bold text-primary mt-0.5">${generatedSow.certificationFee.toLocaleString()} USD</p>
                  </div>
                </div>

                {/* Signature Block */}
                <div className="border-t border-zinc-200 pt-4 flex justify-between items-end">
                  <div className="font-mono text-[8px] text-zinc-400">
                    <p>VERIFICATION BLOCK: VALID_SOW_STATUS</p>
                    <p>SECURE KEY SHA256: BD91-F29D-AA9E-83B4</p>
                  </div>

                  {/* Sign visualizer */}
                  <div className="text-right flex flex-col items-center">
                    <FileSignature size={16} className="text-primary" />
                    <span className="text-[8px] font-mono font-bold border-t border-zinc-400 pt-1 text-zinc-550 block uppercase mt-1">
                      CHIEFS SIGN OFF
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center font-sans border-2 border-dashed border-zinc-200 p-8 text-zinc-400 rounded-none max-w-sm">
              <ClipboardCheck size={36} className="mx-auto text-zinc-300 stroke-[1.5] mb-3" />
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">AWAITING SYSTEM PARAMETERS</p>
              <p className="text-[11px] font-light text-zinc-500 leading-normal">
                Adjust the thermodynamic and physics constraints in the left-hand form panel, then press "Calculate Feasibility Brief" to synthesize an audit document.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
