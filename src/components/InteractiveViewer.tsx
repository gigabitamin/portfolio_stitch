import { useState, useEffect, useRef } from "react";
import { Project, MaterialSpec, SimulationResult } from "../types";
import { ALLOYS, PROJECTS_DATA } from "../data";
import { Play, RotateCcw, AlertTriangle, ShieldCheck, Flame, Cpu, Settings, Layers, Hash } from "lucide-react";

interface InteractiveViewerProps {
  initialProject?: Project;
}

export default function InteractiveViewer({ initialProject }: InteractiveViewerProps) {
  const [selectedProject, setSelectedProject] = useState<Project>(
    initialProject || PROJECTS_DATA[0]
  );
  
  // Find current material
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialSpec>(
    ALLOYS.find(m => m.name === selectedProject.defaultMaterial) || ALLOYS[0]
  );

  // States for sliders
  const [slider1, setSlider1] = useState<number>(selectedProject.parameters[0].default);
  const [slider2, setSlider2] = useState<number>(selectedProject.parameters[1].default);
  const [slider3, setSlider3] = useState<number>(selectedProject.parameters[2].default);

  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(100);
  const [simResults, setSimResults] = useState<SimulationResult>({
    maxStress: 0,
    safetyFactor: 1.5,
    deformation: 0,
    fatigueLifeCycles: "Infinite",
    status: "OPTIMAL",
    meshHeatmap: ""
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  // Synchronize component state if the active project changes via overview clicks
  useEffect(() => {
    if (initialProject) {
      setSelectedProject(initialProject);
      const matchedMaterial = ALLOYS.find(m => m.name === initialProject.defaultMaterial) || ALLOYS[0];
      setSelectedMaterial(matchedMaterial);
      setSlider1(initialProject.parameters[0].default);
      setSlider2(initialProject.parameters[1].default);
      setSlider3(initialProject.parameters[2].default);
      setIsRunning(true);
      setProgress(0);
    }
  }, [initialProject]);

  // Handle project selector change
  const handleProjectChange = (pId: string) => {
    const proj = PROJECTS_DATA.find(p => p.id === pId) || PROJECTS_DATA[0];
    setSelectedProject(proj);
    const matchedMaterial = ALLOYS.find(m => m.name === proj.defaultMaterial) || ALLOYS[0];
    setSelectedMaterial(matchedMaterial);
    setSlider1(proj.parameters[0].default);
    setSlider2(proj.parameters[1].default);
    setSlider3(proj.parameters[2].default);
    setProgress(0);
    setIsRunning(true);
  };

  // Run or restart simulation
  const triggerSimulation = () => {
    setProgress(0);
    setIsRunning(true);
  };

  // Perform engineering physics calculation
  useEffect(() => {
    // 1. Calculate mechanical loads/centrifugal/thermal multipliers
    const param1Normalized = (slider1 - selectedProject.parameters[0].min) / (selectedProject.parameters[0].max - selectedProject.parameters[0].min || 1);
    const param2Normalized = (slider2 - selectedProject.parameters[1].min) / (selectedProject.parameters[1].max - selectedProject.parameters[1].min || 1);
    const param3Normalized = (slider3 - selectedProject.parameters[2].min) / (selectedProject.parameters[2].max - selectedProject.parameters[2].min || 1);

    let baseStress = 100; // MPa
    if (selectedProject.id === "titan-v") {
      // Centrifugal speed (rpm) dominates rotor strain, plus gas pressure and thermal expansion stresses
      const speedTerm = Math.pow(slider1 / 1000, 2) * 0.35 * selectedMaterial.density / 4.43;
      const thermalTerm = slider2 * 0.22 * (selectedMaterial.thermalConductivity / 10 + 1);
      const pressureTerm = slider3 * 1.8;
      baseStress = speedTerm + thermalTerm + pressureTerm;
    } else if (selectedProject.id === "m-series") {
      // Lateral cornering load (kN) dominates, along with dynamics dynamic G force & frequency spikes
      const loadTerm = slider1 * 4.2;
      const freqTerm = slider2 * 0.4 * (100 / selectedMaterial.elasticModulus);
      const gravityTerm = slider3 * 35;
      baseStress = loadTerm + freqTerm + gravityTerm;
    } else {
      // Apex Planetary Gearbox - torque, operational frequencies and temperatures
      const torqueTerm = slider1 * 0.45;
      const testFreq = slider2 * 4.0;
      const oilTemp = slider3 * 0.8 * (15 / selectedMaterial.thermalConductivity);
      baseStress = torqueTerm + testFreq + oilTemp;
    }

    // Material adjustment: High modulus/yield materials sustain stress better but experience different deflections
    const maxStress = Math.round(baseStress * 10) / 10;
    const safetyFactor = Math.round((selectedMaterial.yieldStrength / maxStress) * 100) / 100;
    
    // Hooke's law: stress = strain * elasticModulus -> deflection proportional to Stress/Modulus
    const deformation = Math.round((maxStress / (selectedMaterial.elasticModulus * 1.5)) * 1000) / 1000;

    // S-N Curve fatigue life approximation
    let fatigueLifeCycles = "Infinite";
    if (maxStress > selectedMaterial.ultimateStrength) {
      fatigueLifeCycles = "INSTANT FAIL";
    } else if (maxStress > selectedMaterial.yieldStrength) {
      // Low cycle fatigue
      const exponent = Math.max(2, Math.round(7 * (1 - (maxStress - selectedMaterial.yieldStrength) / (selectedMaterial.ultimateStrength - selectedMaterial.yieldStrength))));
      fatigueLifeCycles = `~ 10^${exponent} duty cycles`;
    } else if (maxStress > selectedMaterial.yieldStrength * 0.6) {
      // High cycle fatigue boundary
      const exponent = Math.min(8, Math.max(5, Math.round(5 + 3 * (1 - (maxStress - selectedMaterial.yieldStrength * 0.6) / (selectedMaterial.yieldStrength * 0.4)))));
      fatigueLifeCycles = `> 10^${exponent} cycles`;
    } else {
      fatigueLifeCycles = "Infinite (S-N Fatigue Limit)";
    }

    let status: "OPTIMAL" | "STRESSED" | "CRITICAL" = "OPTIMAL";
    if (safetyFactor < 1.0) {
      status = "CRITICAL";
    } else if (safetyFactor < 1.4) {
      status = "STRESSED";
    }

    const timer = setTimeout(() => {
      if (progress < 100 && isRunning) {
        setProgress(prev => Math.min(100, prev + 10));
      } else if (progress === 100 && isRunning) {
        setIsRunning(false);
      }
    }, 45);

    setSimResults({
      maxStress,
      safetyFactor,
      deformation,
      fatigueLifeCycles,
      status,
      meshHeatmap: ""
    });

    return () => clearTimeout(timer);
  }, [slider1, slider2, slider3, selectedMaterial, selectedProject, progress, isRunning]);

  // Live Canvas Triangulation Heatmap Simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;

    let tick = 0;
    const stressCoefficient = simResults.maxStress / selectedMaterial.yieldStrength;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw grid backdrop (technical coordinate paper)
      ctx.strokeStyle = "#eef0f5";
      ctx.lineWidth = 1;
      const gridSize = 20;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Outer border crosshairs
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width / 2, 0); ctx.lineTo(width / 2, 10);
      ctx.moveTo(width / 2, height - 10); ctx.lineTo(width / 2, height);
      ctx.moveTo(0, height / 2); ctx.lineTo(10, height / 2);
      ctx.moveTo(width - 10, height / 2); ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Dynamic animation parameters
      const amplitude = Math.min(12, simResults.deformation * 8) * (progress / 100);
      const vibrationFreq = selectedProject.id === "m-series" ? slider2 / 100 : 0.05;

      // Draw vector representation of component with heat stress meshes
      ctx.fillStyle = "rgba(100, 116, 139, 0.05)";
      ctx.fillRect(40, 40, width - 80, height - 80);

      // Generate nodes for the component
      const cols = 15;
      const rows = 10;
      const cellW = (width - 100) / (cols - 1);
      const cellH = (height - 100) / (rows - 1);

      // Render mesh triangles
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
          // Dynamic offset
          const getOffset = (colIndex: number, rowIndex: number) => {
            // Hotspot in center
            const dx = colIndex - cols / 2;
            const dy = rowIndex - rows / 2;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            // Vibration deflection
            let offsetDeflection = Math.sin(tick * vibrationFreq + colIndex * 0.5) * amplitude * (1 - dist / cols);
            if (colIndex === 0 || colIndex === cols - 1) offsetDeflection = 0; // Solidly mounted ends
            return offsetDeflection;
          };

          const x1 = 50 + c * cellW;
          const y1 = 50 + r * cellH + getOffset(c, r);
          const x2 = 50 + (c + 1) * cellW;
          const y2 = 50 + r * cellH + getOffset(c + 1, r);
          const x3 = 50 + c * cellW;
          const y3 = 50 + (r + 1) * cellH + getOffset(c, r + 1);
          const x4 = 50 + (c + 1) * cellW;
          const y4 = 50 + (r + 1) * cellH + getOffset(c + 1, r + 1);

          // Calculate local thermal stress based on position
          const getHeatColor = (colIdx: number, rowIdx: number) => {
            const dx = colIdx - cols / 2;
            const dy = rowIdx - rows / 2;
            const distNormalized = 1 - Math.sqrt(dx * dx + dy * dy) / (cols / 1.4);
            const intensity = Math.min(1.0, Math.max(0.0, distNormalized * stressCoefficient));
            
            // Generate RGB thermal color (low = blue, mid = orange, high = red)
            let r_col = Math.round(intensity * 230 + 30);
            let g_col = Math.round((1 - Math.abs(intensity - 0.5) * 2) * 120 + 40);
            let b_col = Math.round((1 - intensity) * 200 + 40);
            
            if (progress < 100) {
              // During loading, show scanning lines
              const sweep = (tick % 50) / 50;
              if (Math.abs(rowIdx / rows - sweep) < 0.1) {
                r_col = 28; g_col = 105; b_col = 212; // Scanned elements highlighted blue
              }
            }

            return `rgba(${r_col}, ${g_col}, ${b_col}, 0.55)`;
          };

          // Draw Triangle 1
          ctx.fillStyle = getHeatColor(c, r);
          ctx.strokeStyle = "rgba(226, 232, 240, 0.6)";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineTo(x3, y3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Draw Triangle 2
          ctx.fillStyle = getHeatColor(c + 1, r + 1);
          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(x4, y4);
          ctx.lineTo(x3, y3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }

      // Draw anchor plates on left and right borders
      ctx.fillStyle = "#334155";
      ctx.fillRect(35, 40, 15, height - 80);
      ctx.fillRect(width - 50, 40, 15, height - 80);

      // Anchor bolts details
      ctx.fillStyle = "#94a3b8";
      for (let y = 60; y < height - 50; y += 40) {
        ctx.beginPath();
        ctx.arc(42, y, 4, 0, Math.PI * 2);
        ctx.arc(width - 42, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Highlight peak stress point in the middle
      if (simResults.maxStress > 0) {
        ctx.strokeStyle = simResults.status === "CRITICAL" ? "#ef4444" : "#f59e0b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const midX = width / 2;
        const midY = height / 2 + Math.sin(tick * vibrationFreq + cols/2 * 0.5) * amplitude * 0.3;
        ctx.arc(midX, midY, 15 + Math.sin(tick * 0.08) * 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = simResults.status === "CRITICAL" ? "#ef4444" : "#f59e0b";
        ctx.font = "bold 9px monospace";
        ctx.fillText("PEAK MAX STRUCTURAL LOAD", midX - 60, midY - 24);
        ctx.fillText(`${simResults.maxStress} MPa`, midX - 25, midY + 4);
      }

      // Scanner scanline if running
      if (progress < 100) {
        ctx.strokeStyle = "rgba(0, 81, 174, 0.4)";
        ctx.lineWidth = 2;
        const lineY = 50 + (progress / 100) * (height - 100);
        ctx.beginPath();
        ctx.moveTo(40, lineY);
        ctx.lineTo(width - 40, lineY);
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [selectedProject, slider2, simResults, selectedMaterial, progress]);

  return (
    <div id="stress_simulator_panel" className="bg-white border border-hairline relative">
      {/* Simulation Header Panel */}
      <div className="bg-surface-dark text-white p-6 md:p-8 border-b border-hairline">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <span className="text-[10px] tracking-[0.15em] font-sans font-bold text-primary px-2 py-1 bg-white inline-block mb-3">
              ACTIVE STRESS PLATFORM
            </span>
            <h2 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight">
              FINITE ELEMENT ANALYSIS (FEA) LAB
            </h2>
            <p className="font-sans font-light text-xs text-slate-300 mt-1 max-w-2xl">
              Simulate true thermal expansions, torsional stresses, and shear failures. Calibrate real materials and review mathematical S-N safety margins dynamically.
            </p>
          </div>

          {/* Quick Dropdown Selector */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">TARGET COMPONENT:</span>
            <select
              id="part-select-dropdown"
              value={selectedProject.id}
              onChange={(e) => handleProjectChange(e.target.value)}
              className="bg-slate-800 border border-slate-600 text-xs font-sans text-white px-3 py-2 focus:border-primary focus:outline-none"
            >
              {PROJECTS_DATA.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Visualizer vs Controls & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Hand: Visualizer Screen */}
        <div className="lg:col-span-7 bg-slate-50 border-r border-hairline p-4 md:p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-hairline pb-3 mb-4">
            <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 font-medium">
              <Cpu className="text-primary" size={13} />
              <span>FEA MESH GRAPH ({canvasRef.current?.width || 0} x {canvasRef.current?.height || 0})</span>
            </div>
            
            <div className="flex items-center gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-blue-500 inline-block"></span> Low Strains</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-yellow-500 inline-block"></span> High Strains</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-red-600 inline-block"></span> Failure Yields</span>
            </div>
          </div>

          {/* Canvas Plot */}
          <div className="w-full aspect-[4/3] bg-white border border-hairline relative overflow-hidden flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={600}
              height={450}
              className="w-full h-full block"
            />
            {progress < 100 && (
              <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-3xs flex flex-col justify-center items-center pointer-events-none">
                <div className="bg-surface-dark border border-slate-700 text-white p-4 font-mono text-center tracking-wider max-w-sm">
                  <p className="text-xs font-bold uppercase mb-2 animate-pulse text-primary flex items-center justify-center gap-2">
                    <Hash size={13} className="animate-spin" /> RUNNING ALGORITHM...
                  </p>
                  <p className="text-[10px] text-zinc-400">TOLERANCING BOUNDS: {progress}% EVALUATED</p>
                  <div className="w-full bg-slate-800 h-1 mt-3">
                    <div className="bg-primary h-full transition-all duration-75" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mathematical Formula Preview below solver */}
          <div className="mt-4 bg-zinc-50 border border-hairline p-4 font-mono">
            <p className="text-[11px] font-bold text-ink-primary uppercase tracking-tight flex items-center gap-1 text-primary">
              <Layers size={11} /> {selectedProject.formula.name}
            </p>
            <p className="text-[12px] text-zinc-600 bg-white border border-hairline py-3 px-4 my-2 text-center overflow-x-auto select-all select-none">
              {selectedProject.formula.expression}
            </p>
            <p className="text-[10px] text-zinc-500 leading-relaxed font-sans font-light">
              <strong>EVALUATION METHODOLOGY:</strong> {selectedProject.formula.appliedValue}
            </p>
          </div>
        </div>

        {/* Right Hand: Parameters & Dynamic Indicators */}
        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-8">
          <div>
            <p className="text-[11px] font-sans font-bold tracking-[0.1em] text-primary uppercase mb-4">
              CALIBRATION CONTROLS
            </p>

            {/* Material Selector Row */}
            <div className="mb-6 font-sans">
              <label className="block text-xs font-bold text-zinc-800 uppercase tracking-wider mb-2">
                1. Structural Metallocene Alloy
              </label>
              <div className="grid grid-cols-2 gap-2">
                {ALLOYS.map((alloy) => {
                  const isCur = selectedMaterial.name === alloy.name;
                  return (
                    <button
                      key={alloy.name}
                      onClick={() => {
                        setSelectedMaterial(alloy);
                        triggerSimulation();
                      }}
                      className={`text-left p-3 border font-sans hover:bg-surface-soft transition-all ${
                        isCur
                          ? "border-primary bg-blue-50/50"
                          : "border-hairline bg-white"
                      }`}
                    >
                      <p className="text-xs font-bold text-zinc-900 leading-tight">{alloy.name.split(" ")[0]}</p>
                      <p className="text-[10px] text-zinc-500 font-mono mt-1">YS: {alloy.yieldStrength} MPa</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Slider Parameters */}
            <div className="space-y-5">
              <p className="text-xs font-bold text-zinc-800 uppercase tracking-wider border-b border-hairline pb-2 mb-2">
                2. Physic Stress Inputs
              </p>

              {/* Slider 1 */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  <span className="text-zinc-600 font-sans">{selectedProject.parameters[0].name.toUpperCase()}</span>
                  <span className="font-bold text-primary bg-slate-50 px-2 py-0.5 border border-hairline">
                    {slider1.toLocaleString()} {selectedProject.parameters[0].unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={selectedProject.parameters[0].min}
                  max={selectedProject.parameters[0].max}
                  value={slider1}
                  onChange={(e) => {
                    setSlider1(Number(e.target.value));
                    setProgress(100); // Live update directly
                  }}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mt-1">
                  <span>MIN: {selectedProject.parameters[0].min}</span>
                  <span>MAX: {selectedProject.parameters[0].max}</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  <span className="text-zinc-600 font-sans">{selectedProject.parameters[1].name.toUpperCase()}</span>
                  <span className="font-bold text-primary bg-slate-50 px-2 py-0.5 border border-hairline">
                    {slider2.toLocaleString()} {selectedProject.parameters[1].unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={selectedProject.parameters[1].min}
                  max={selectedProject.parameters[1].max}
                  value={slider2}
                  onChange={(e) => {
                    setSlider2(Number(e.target.value));
                    setProgress(100);
                  }}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mt-1">
                  <span>MIN: {selectedProject.parameters[1].min}</span>
                  <span>MAX: {selectedProject.parameters[1].max}</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  <span className="text-zinc-600 font-sans">{selectedProject.parameters[2].name.toUpperCase()}</span>
                  <span className="font-bold text-primary bg-slate-50 px-2 py-0.5 border border-hairline">
                    {slider3.toLocaleString()} {selectedProject.parameters[2].unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={selectedProject.parameters[2].min}
                  max={selectedProject.parameters[2].max}
                  value={slider3}
                  onChange={(e) => {
                    setSlider3(Number(e.target.value));
                    setProgress(100);
                  }}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mt-1">
                  <span>MIN: {selectedProject.parameters[2].min}</span>
                  <span>MAX: {selectedProject.parameters[2].max}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Calculated Output Stats & Real-Time Security Warning */}
          <div className="pt-6 border-t border-hairline space-y-4 font-sans">
            <p className="text-[11px] font-sans font-bold tracking-[0.1em] text-primary uppercase">
              DEFORMATION METRIC METRICS
            </p>

            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="border border-hairline p-3 bg-zinc-50">
                <p className="text-[10px] text-zinc-500 leading-none mb-1">MAX VM STRESS</p>
                <p className="text-lg font-bold text-zinc-900 leading-tight">
                  {simResults.maxStress} <span className="text-[10px]">MPa</span>
                </p>
              </div>

              <div className="border border-hairline p-3 bg-zinc-50">
                <p className="text-[10px] text-zinc-500 leading-none mb-1">True Deflection</p>
                <p className="text-lg font-bold text-zinc-900 leading-tight">
                  {simResults.deformation} <span className="text-[10px]">mm</span>
                </p>
              </div>

              <div className="border border-hairline p-3 bg-zinc-50 col-span-2 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-zinc-500 leading-none mb-1">S-N FATIGUE BOUNDS</p>
                  <p className="text-xs font-bold text-zinc-900 mt-0.5">{simResults.fatigueLifeCycles}</p>
                </div>
                <span className="text-[10px] text-zinc-400 bg-white border border-border px-2 py-1 font-sans">
                  Coffin-Manson Eq
                </span>
              </div>
            </div>

            {/* SAFETY FACTOR FLAG PANEL */}
            <div
              className={`p-4 border font-sans flex items-center justify-between transition-all ${
                simResults.status === "CRITICAL"
                  ? "bg-red-50 border-red-500 text-red-700 animate-pulse"
                  : simResults.status === "STRESSED"
                  ? "bg-yellow-50 border-yellow-500 text-yellow-800"
                  : "bg-emerald-50 border-emerald-500 text-emerald-800"
              }`}
            >
              <div className="flex items-start gap-3">
                {simResults.status === "CRITICAL" ? (
                  <AlertTriangle className="mt-0.5 shrink-0 animate-bounce" size={18} />
                ) : (
                  <ShieldCheck className="mt-0.5 shrink-0" size={18} />
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide leading-tight">
                    {simResults.status === "CRITICAL"
                      ? "CRITICAL STRUCTURAL WARNING"
                      : simResults.status === "STRESSED"
                      ? "STRESS MARGIN WARNING"
                      : "STRUCTURAL SAFETY INTEGRITY"}
                  </p>
                  <p className="text-[11px] mt-1 opacity-90 font-light">
                    {simResults.status === "CRITICAL"
                      ? `Yield point (${selectedMaterial.yieldStrength} MPa) exceeded! Micro-fracturing imminent.`
                      : simResults.status === "STRESSED"
                      ? "Tolerances are approaching physical shear limitations."
                      : `Highly secure. Peak operating stresses are within dynamic bounds.`}
                  </p>
                </div>
              </div>

              {/* Safety Factor big number circle */}
              <div className="text-center shrink-0 ml-4 font-mono">
                <p className="text-[9px] uppercase tracking-wider opacity-75 leading-none">SF</p>
                <p className="text-xl font-bold font-mono tracking-tighter leading-none mt-1">
                  {simResults.safetyFactor}x
                </p>
              </div>
            </div>

            {/* Run Actions Bar */}
            <div className="flex gap-2">
              <button
                onClick={triggerSimulation}
                className="flex-1 bg-primary hover:bg-primary-hover text-white py-3 font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.99] rounded-none cursor-pointer"
              >
                <Play size={13} fill="currentColor" /> Recalculate Mesh
              </button>
              
              <button
                onClick={() => {
                  setSlider1(selectedProject.parameters[0].default);
                  setSlider2(selectedProject.parameters[1].default);
                  setSlider3(selectedProject.parameters[2].default);
                  triggerSimulation();
                }}
                className="px-4 border border-hairline hover:bg-surface-soft text-ink-primary transition-all flex items-center justify-center rounded-none cursor-pointer"
                title="Reset Parameters"
              >
                <RotateCcw size={14} className="stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
