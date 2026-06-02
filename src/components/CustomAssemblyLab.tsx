import { useState } from "react";
import { ALLOYS } from "../data";
import { CustomComponent } from "../types";
import { Plus, Trash2, Printer, ShieldCheck, HelpCircle, FileText } from "lucide-react";

export default function CustomAssemblyLab() {
  const [partName, setPartName] = useState("SUSPENSION LINK-NODE");
  const [selectedAlloy, setSelectedAlloy] = useState(ALLOYS[0]); // Titanium default
  const [width, setWidth] = useState(250); // mm
  const [height, setHeight] = useState(150); // mm
  const [depth, setDepth] = useState(15); // mm
  const [toleranceGrade, setToleranceGrade] = useState("± 0.002 mm (ISO IT1)");
  const [toleranceFactor, setToleranceFactor] = useState(1.4); // Cost multiplier
  const [surfaceFinish, setSurfaceFinish] = useState("0.05 Ra (Diamond Lapping)");
  const [finishFactor, setFinishFactor] = useState(1.3); // Cost multiplier

  const [drillHoles, setDrillHoles] = useState<CustomComponent["drillHoles"]>([
    { x: 50, y: 75, r: 12 },
    { x: 200, y: 75, r: 12 },
  ]);

  // Handle adding custom drill holes
  const addDrillHole = () => {
    if (drillHoles.length >= 8) return;
    const newX = Math.round(40 + Math.random() * (width - 80));
    const newY = Math.round(30 + Math.random() * (height - 60));
    const newR = Math.round(6 + Math.random() * 10);
    setDrillHoles([...drillHoles, { x: newX, y: newY, r: newR }]);
  };

  // Remove specific drill hole
  const removeDrillHole = (index: number) => {
    setDrillHoles(drillHoles.filter((_, i) => i !== index));
  };

  // Perform Volume, Mass, and Cost calculations
  // Base volume in cm³ = (W * H * D) - sum(pi * r² * D) all converted to cm
  const baseVolumeCm3 = (width * height * depth) / 1000;
  const holesVolumeCm3 = drillHoles.reduce((acc, hole) => {
    const areaMm = Math.PI * Math.pow(hole.r, 2);
    const volMm3 = areaMm * depth;
    return acc + volMm3;
  }, 0) / 1000;

  const finalVolumeCm3 = Math.max(1, baseVolumeCm3 - holesVolumeCm3);
  const calculatedWeightKg = Math.round((finalVolumeCm3 * selectedAlloy.density) * 100) / 1000;

  // Base raw material cost + machining cost adjusted by tolerances, finishes, and complexity
  const rawMaterialCost = calculatedWeightKg * (selectedAlloy.name.includes("Titanium") ? 75 : selectedAlloy.name.includes("Nickel") ? 95 : selectedAlloy.name.includes("Aluminum") ? 20 : 35);
  const machiningCost = (50 + drillHoles.length * 15 + (width * height * 0.005)) * toleranceFactor * finishFactor;
  const estimatedCost = Math.round((rawMaterialCost + machiningCost) * 100) / 100;

  // Mock Printing SOW Specification
  const handlePrintDraft = () => {
    const printContent = `
===================================================
PRECISION MANUFACTURING BLUEPRINT CERTIFICATE
===================================================
PART DEFINITION: ${partName.toUpperCase()}
DATE GENERATED: ${new Date().toLocaleDateString()}
ALLOY DATUM: ${selectedAlloy.name}
---------------------------------------------------
DIMENSIONAL SPECS:
- Width (X): ${width} mm
- Height (Y): ${height} mm
- Thickness (Z): ${depth} mm
- Calculated Volume: ${finalVolumeCm3.toFixed(2)} cm³
- Estimated Component Mass: ${calculatedWeightKg.toFixed(3)} kg
---------------------------------------------------
FABRICATION CRITERIA:
- Precision Tolerance: ${toleranceGrade}
- Machined Surface Finish: ${surfaceFinish}
- Drilling Holes Registered: ${drillHoles.length} units
${drillHoles.map((h, i) => `  * Hole #${i+1}: Radius ${h.r}mm at Coordinate (${h.x}mm, ${h.y}mm)`).join("\n")}
---------------------------------------------------
FINANCIAL AUDIT:
- CNC Operation Hours: ${(0.5 + drillHoles.length * 0.15).toFixed(2)} Hrs
- Estimated Unit Cost: $${estimatedCost.toLocaleString()} USD
===================================================
STATUS: ISO9001/AS9100 QUALIFIED BLUEPRINT
===================================================
`;
    alert(printContent);
  };

  return (
    <div id="blueprint_lab_panel" className="bg-white border border-hairline relative">
      {/* Platform Header */}
      <div className="bg-surface-dark text-white p-6 md:p-8 border-b border-hairline">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <span className="text-[10px] tracking-[0.15em] font-sans font-bold text-primary bg-white inline-block px-2 py-0.5 uppercase mb-3">
              BLUEPRINT PLATFORM
            </span>
            <h2 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight">
              PRECISION ASSEMBLY LAB
            </h2>
            <p className="font-sans font-light text-xs text-slate-300 mt-1 max-w-2xl">
              Model proprietary mechanical templates. Specify custom stress-relief drills, select precise aerospace micro-machining tolerances, and analyze mass yields.
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-300 uppercase">PART IDENTIFIER:</span>
            <input
              id="part-identifier-input"
              type="text"
              value={partName}
              onChange={(e) => setPartName(e.target.value)}
              className="bg-slate-800 border border-slate-600 text-xs font-mono text-white px-3 py-2 uppercase focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Hand: Blueprint Draft Vector Viewport */}
        <div className="lg:col-span-7 bg-slate-50 border-r border-hairline p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-hairline pb-3 mb-6">
              <span className="font-mono text-[11px] text-zinc-500 font-medium tracking-wide">
                TOP-DOWN DRAFT VIEWPORT (PLATE METRIC COORDS IN MM)
              </span>
              <span className="text-[10px] font-mono text-zinc-400 bg-white border border-hairline px-2 py-0.5">
                SCALE 1:1
              </span>
            </div>

            {/* Interactive Blueprint Vector Stage */}
            <div className="w-full aspect-[4/3] bg-white border border-hairline relative overflow-hidden flex items-center justify-center p-8">
              {/* Technical Drawing Grids */}
              <div className="absolute inset-0 border border-double border-zinc-200 m-3 flex justify-between pointer-events-none p-2 font-mono text-[9px] text-zinc-400">
                <span>(0,0)</span>
                <span>(X:{width}, Y:0)</span>
              </div>
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-zinc-100 pointer-events-none"></div>
              <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-zinc-100 pointer-events-none"></div>

              {/* Renders Actual Simulated Metal Plate */}
              <div
                id="draft-metal-plate"
                className="bg-zinc-100/70 border border-zinc-500 relative transition-all shadow-inner"
                style={{
                  width: `${Math.min(100, (width / 500) * 100)}%`,
                  height: `${Math.min(100, (height / 500) * 100)}%`,
                  maxHeight: "85%",
                  maxWidth: "85%",
                }}
              >
                {/* Renders dimension tags on corners */}
                <div className="absolute -top-4 inset-x-0 flex justify-between px-1 font-mono text-[9px] text-zinc-500 border-b border-dotted border-zinc-300">
                  <span>DX</span>
                  <span>{width} mm</span>
                  <span>DX</span>
                </div>
                
                <div className="absolute -left-6 inset-y-0 flex flex-col justify-between py-1 font-mono text-[9px] text-zinc-500 border-r border-dotted border-zinc-300 h-full">
                  <span>DY</span>
                  <span className="rotate-270 scale-90">{height} mm</span>
                  <span>DY</span>
                </div>

                {/* Drill holes array indicators */}
                {drillHoles.map((hole, index) => {
                  // Normalize coordinate positioning
                  const pctX = (hole.x / width) * 100;
                  const pctY = (hole.y / height) * 100;
                  return (
                    <div
                      key={index}
                      className="absolute -translate-x-1/2 -translate-y-1/2 bg-white border border-zinc-700 rounded-full flex items-center justify-center font-mono text-[8px] text-zinc-600 shadow-sm"
                      style={{
                        left: `${pctX}%`,
                        top: `${pctY}%`,
                        width: `${(hole.r * 2 / Math.max(width, height)) * 100}%`,
                        minWidth: "14px",
                        aspectRatio: "1/1",
                      }}
                      title={`Hole #${index+1}: Coordinates (${hole.x}mm, ${hole.y}mm), radius ${hole.r}mm`}
                    >
                      <span>Ø{hole.r}</span>
                      
                      {/* Crosshairs center */}
                      <div className="absolute w-2 h-[1px] bg-red-600"></div>
                      <div className="absolute h-2 w-[1px] bg-red-600"></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Guidelines notes */}
          <div className="mt-4 bg-zinc-50 border border-hairline p-4 font-mono text-[10px] text-zinc-500 leading-normal">
            <p className="font-bold text-zinc-700 uppercase mb-1 flex items-center gap-1">
              <ShieldCheck size={11} className="text-primary" /> SUB-MICRON QUALITY COMPLIANCE GATEWAY
            </p>
            <p>
              By adding custom circular drill points, micro-stress distribution parameters are calculated dynamically. Avoid placing holes closer than 1.5 times their diameter to the borders to prevent mechanical shear stress concentration.
            </p>
          </div>
        </div>

        {/* Right Hand: Plate Properties & Adjustments */}
        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-8">
          <div>
            <p className="text-[11px] font-sans font-bold tracking-[0.1em] text-primary uppercase mb-4">
              BLUEPRINT PARAMETERS
            </p>

            {/* Dimensional properties sliders */}
            <div className="space-y-4 mb-6 font-sans">
              <p className="text-xs font-bold text-zinc-800 uppercase tracking-wide border-b border-hairline pb-2 mb-2">
                1. Structural Envelope
              </p>

              {/* Alloy selection */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">ALLOY FILENAME</label>
                <select
                  id="blueprint-alloy-select"
                  value={selectedAlloy.name}
                  onChange={(e) => {
                    const match = ALLOYS.find(a => a.name === e.target.value);
                    if (match) setSelectedAlloy(match);
                  }}
                  className="w-full bg-white border border-hairline text-xs font-sans text-zinc-800 px-3 py-2 focus:border-primary focus:outline-none"
                >
                  {ALLOYS.map((alloy) => (
                    <option key={alloy.name} value={alloy.name}>
                      {alloy.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Width Slider */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span>Width (X-Axis)</span>
                  <span className="font-bold text-primary">{width} mm</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={500}
                  value={width}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setWidth(val);
                    // Adjust holes that go out of bounds
                    setDrillHoles(drillHoles.map(h => ({
                      ...h,
                      x: Math.min(val - 20, h.x)
                    })));
                  }}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
              </div>

              {/* Height Slider */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span>Height (Y-Axis)</span>
                  <span className="font-bold text-primary">{height} mm</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={500}
                  value={height}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setHeight(val);
                    // Adjust holes out of bounds
                    setDrillHoles(drillHoles.map(h => ({
                      ...h,
                      y: Math.min(val - 20, h.y)
                    })));
                  }}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
              </div>

              {/* Thickness depth */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span>THICKNESS (Z-AXIS)</span>
                  <span className="font-bold text-primary">{depth} mm</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={100}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-200 accent-primary cursor-pointer focus:outline-none"
                />
              </div>
            </div>

            {/* Drills configuration panel */}
            <div className="mb-6">
              <div className="flex justify-between items-center border-b border-hairline pb-2 mb-3">
                <span className="text-xs font-bold text-zinc-800 uppercase tracking-wide">
                  2. Precision Stress drills ({drillHoles.length}/8)
                </span>
                {drillHoles.length < 8 && (
                  <button
                    onClick={addDrillHole}
                    className="text-[10px] bg-primary text-white font-bold px-2 py-1 flex items-center gap-1 hover:bg-primary-hover transition-all"
                  >
                    <Plus size={11} /> ADD DRILL
                  </button>
                )}
              </div>

              {drillHoles.length === 0 ? (
                <div className="text-center py-4 border border-dashed border-hairline bg-zinc-50 font-sans text-xs text-zinc-500 font-light">
                  No structural relief holes added to this plate. Added holes show coordinates drafting lines.
                </div>
              ) : (
                <div className="space-y-2 max-h-40 overflow-y-auto pr-2 font-mono text-[11px]">
                  {drillHoles.map((hole, i) => (
                    <div key={i} className="flex justify-between items-center bg-zinc-100 px-3 py-2 border border-hairline">
                      <span>HOLE #{i+1}: Coordinate ({hole.x}mm, {hole.y}mm) | Radius: {hole.r}mm</span>
                      <button
                        onClick={() => removeDrillHole(i)}
                        className="text-zinc-400 hover:text-red-600 transition-colors"
                        title="Remove segment"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tolerances and finishes */}
            <div className="grid grid-cols-2 gap-4 font-sans mb-8">
              <div>
                <label className="block text-[10px] font-bold text-zinc-600 uppercase mb-1">Tolerancing Grade</label>
                <select
                  id="blueprint-tolerance-select"
                  value={toleranceGrade}
                  onChange={(e) => {
                    setToleranceGrade(e.target.value);
                    setToleranceFactor(e.target.value.includes("IT1") ? 1.4 : e.target.value.includes("IT01") ? 2.2 : e.target.value.includes("IT5") ? 1.1 : 0.8);
                  }}
                  className="w-full bg-white border border-hairline text-xs py-2 px-3 focus:outline-none"
                >
                  <option value="± 0.001 mm (ISO IT01)">± 0.001 mm (IT01) Ultra</option>
                  <option value="± 0.002 mm (ISO IT1)">± 0.002 mm (IT1) High</option>
                  <option value="± 0.05 mm (ISO IT5)">± 0.05 mm (IT5) Med</option>
                  <option value="± 0.15 mm (ISO IT9)">± 0.15 mm (IT9) Standard</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-600 uppercase mb-1">Machined surface roughness</label>
                <select
                  id="blueprint-roughness-select"
                  value={surfaceFinish}
                  onChange={(e) => {
                    setSurfaceFinish(e.target.value);
                    setFinishFactor(e.target.value.includes("Diamond") ? 1.6 : e.target.value.includes("Mirror") ? 1.3 : e.target.value.includes("Electro") ? 1.1 : 0.9);
                  }}
                  className="w-full bg-white border border-hairline text-xs py-2 px-3 focus:outline-none"
                >
                  <option value="0.02 Ra (Diamond Lapping)">0.02 Ra (Diamond Lapping)</option>
                  <option value="0.05 Ra (Mirror Lapped Finishing)">0.05 Ra (Mirror Lapped)</option>
                  <option value="0.2 Ra (Anodized Electro-Polish)">0.2 Ra (Electro-Polish)</option>
                  <option value="1.5 Ra (Raw Extruded finish)">1.5 Ra (Raw Extruded)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Calculations & printing actions */}
          <div className="pt-6 border-t border-hairline font-sans space-y-4">
            <p className="text-[11px] font-sans font-bold tracking-[0.1em] text-primary uppercase">
              COORDINATE DRAFT METRICS
            </p>

            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="bg-zinc-50 border border-hairline p-3">
                <p className="text-[9px] text-zinc-500 mb-0.5">FINAL NET VOLUME</p>
                <p className="font-sans font-bold text-lg text-zinc-900 leading-tight">
                  {finalVolumeCm3.toLocaleString(undefined, { maximumFractionDigits: 1 })} <span className="text-xs font-mono font-medium">cm³</span>
                </p>
              </div>

              <div className="bg-zinc-50 border border-hairline p-3">
                <p className="text-[9px] text-zinc-500 mb-0.5">TOTAL COMPONENT WEIGH</p>
                <p className="font-sans font-bold text-lg text-zinc-900 leading-tight">
                  {calculatedWeightKg.toLocaleString(undefined, { maximumFractionDigits: 3 })} <span className="text-xs font-mono font-medium">kg</span>
                </p>
              </div>

              <div className="bg-zinc-50 border border-hairline p-3 col-span-2 flex justify-between items-center">
                <div>
                  <p className="text-[9px] text-zinc-500">ESTIMATED CNC CNC ESTIMATED COST</p>
                  <p className="font-sans font-bold text-xl text-primary mt-0.5">${estimatedCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</p>
                </div>
                <span className="text-[10px] font-sans font-medium text-zinc-400 bg-white border border-hairline px-2 py-1 text-right">
                  DDP Incoterms
                </span>
              </div>
            </div>

            {/* Print SOW & Verify compliance */}
            <button
              onClick={handlePrintDraft}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3.5 px-4 text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer rounded-none"
            >
              <Printer size={13} /> EXPORT BLUEPRINT AUDIT CERTIFICATE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
