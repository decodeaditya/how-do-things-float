import { useState } from 'react';

const examples = [
    { label: 'Pine Wood in Water', obj: 0.5, fluid: 1.0, size: 8 },
    { label: 'Ice Cube in Water', obj: 0.92, fluid: 1.0, size: 6 },
    { label: 'Human in Dead Sea', obj: 0.98, fluid: 1.24, size: 15 },
    { label: 'Solid Steel in Water', obj: 7.8, fluid: 1.0, size: 10 },
    { label: 'Iron Block in Mercury', obj: 7.8, fluid: 13.6, size: 12 },
];

const sliderLabels = [
    ['0.5 cm³/g', '14.0 cm³/g'],
    ['0.5 cm³/g', '14.0 cm³/g'],
    ['1 (Small)', '20 (Huge)']
]

const InteractiveGame = () => {
    const [objectDensity, setObjectDensity] = useState(0.5);
    const [fluidDensity, setFluidDensity] = useState(1.0);
    const [objectSize, setObjectSize] = useState(8);

    const volumeCm3 = objectSize;
    const objectMassGrams = objectDensity * volumeCm3;
    const ratio = objectDensity / fluidDensity;
    const isNeutral = Math.abs(objectDensity - fluidDensity) < 0.02;
    const isFloating = objectDensity <= fluidDensity;

    const submergedFraction = Math.min(1, Math.max(0.05, ratio));
    const displacedVolume = volumeCm3 * submergedFraction;

    const gravityForce = ((objectMassGrams / 1000) * 9.8).toFixed(3);
    const buoyantForce = (((displacedVolume * fluidDensity) / 1000) * 9.8).toFixed(3);

    const minSize = 56;
    const maxSize = 132;
    const scaleFactor = (Math.cbrt(objectSize) - 1) / (Math.cbrt(20) - 1);
    const blockSizePx = Math.round(minSize + scaleFactor * (maxSize - minSize));

    const waterSurfaceY = 120;
    const tankBottomY = 304;

    const blockTopY = isNeutral
        ? waterSurfaceY + (tankBottomY - waterSurfaceY - blockSizePx) / 2
        : isFloating
            ? waterSurfaceY - blockSizePx * (1 - submergedFraction)
            : tankBottomY - blockSizePx;

    const getFluidStyle = () => {
        if (fluidDensity >= 10) return 'bg-slate-400/80 border-slate-500'; // like mercury
        if (fluidDensity >= 1.2) return 'bg-teal-400/45 border-teal-500'; // salty water
        if (fluidDensity < 0.85) return 'bg-amber-300/40 border-amber-400'; // like oil
        return 'bg-sky-400/40 border-sky-500'; // else normal water
    };

    const getFluidMaterial = (d: number) => {
        if (d <= 0.85) return "Gasoline";
        if (d <= 1.1) return "Fresh Water";
        if (d <= 1.5) return "Dead Sea";
        if (d <= 12.5) return "Heavy Liquid";
        return "Liquid Mercury";
    };


    const getObjectMaterial = (d: number) => {
        if (d <= 0.6) return "Balsa Wood";
        if (d <= 0.9) return "Pine Wood";
        if (d <= 1.1) return "Ice";
        if (d <= 1.5) return "Plastic";
        if (d <= 7.9) return "Steel";
        return "Lead";
    }

    return (
        <section
            className="max-w-6xl mx-auto px-6 sm:px-10 pb-5"
        >
            <header className="max-w-2xl space-y-3 mb-10 text-center mx-auto">
                <h2
                    className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
                >
                    Try Scenarios
                </h2>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                    Experiment with the object’s density, swap the fluid, or change the block’s size to see how buoyancy and gravity behave.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
                    <div className="space-y-6">
                        <Slider
                            label="Object Density"
                            unit="g/cm³"
                            value={objectDensity}
                            min={0.5}
                            max={14.0}
                            step={0.5}
                            onChange={setObjectDensity}
                            sliderLabels={sliderLabels[0]}
                            description={getObjectMaterial(objectDensity)}
                        />

                        <Slider
                            label="Fluid Density"
                            unit="g/cm³"
                            value={fluidDensity}
                            min={0.5}
                            max={14.0}
                            step={0.5}
                            onChange={setFluidDensity}
                            sliderLabels={sliderLabels[1]}
                            description={getFluidMaterial(fluidDensity)}
                        />

                        <Slider
                            label="Object Volume"
                            value={objectSize}
                            unit="cm³"
                            min={1}
                            max={20}
                            step={1}
                            onChange={setObjectSize}
                            sliderLabels={sliderLabels[2]}
                        />
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-slate-100">
                        <p className="text-xs font-bold text-slate-400">
                            Some common examples:
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {examples.map((preset) => (
                                <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => {
                                        setObjectDensity(preset.obj);
                                        setFluidDensity(preset.fluid);
                                        setObjectSize(preset.size);
                                    }}
                                    className="text-xs font-semibold px-3 py-1.5 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition cursor-pointer"
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">

                    <div className="relative h-80 w-full rounded border-2 border-slate-300 bg-slate-50 overflow-hidden shadow-inner">
                        <span className="absolute top-3 left-4 text-xs font-semibold text-slate-400">
                            Air
                        </span>

                        <div
                            style={{
                                width: `${blockSizePx}px`,
                                height: `${blockSizePx}px`,
                                top: `${blockTopY}px`,
                            }}
                            className="absolute left-1/2 -translate-x-1/2  bg-indigo-600 border-2 border-indigo-800 shadow-md flex flex-col items-center justify-center text-white transition-all duration-300 ease-out z-10"
                        >
                            <span className="text-xs font-extrabold">
                                {objectDensity.toFixed(2)}
                            </span>
                            <span className="text-[10px] opacity-80">g/cm³</span>
                        </div>

                        <div
                            style={{ top: `${waterSurfaceY}px` }}
                            className={`absolute inset-x-0 bottom-0 border-t-2 transition-colors duration-500 z-20 pointer-events-none ${getFluidStyle()}`}
                        >
                            <span className="absolute bottom-3 left-4 text-xs font-bold text-slate-700/80">
                                Fluid: {fluidDensity.toFixed(2)} g/cm³
                            </span>
                        </div>
                    </div>

                    <div
                        className={`rounded px-5 py-3.5 flex items-center ${isNeutral
                            ? 'bg-amber-50 text-amber-900'
                            : isFloating
                                ? 'bg-indigo-50'
                                : 'bg-blue-50'
                            }`}
                    >
                        <div>
                            <p className="text-sm font-bold opacity-75">
                                Object is currently:
                            </p>
                            <p className="text-lg font-extrabold">
                                {isNeutral
                                    ? 'Neutrally Buoyant (Suspended)'
                                    : isFloating
                                        ? `Floating and ${Math.round(submergedFraction * 100)}% submerged in the fluid`
                                        : 'Sinking (Weight > Buoyancy)'}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded bg-gray-100 p-3.5">
                            <p className="text-xs font-semibold text-slate-500">
                                Downward Weight
                            </p>
                            <p className="text-lg font-extrabold text-slate-900">
                                {gravityForce} N
                            </p>
                            <p className="text-[11px] text-slate-400">
                                Mass: {objectMassGrams.toFixed(1)} g
                            </p>
                        </div>
                        <div className="rounded bg-gray-100 p-3.5">
                            <p className="text-xs font-semibold text-slate-500">
                                Upward Buoyancy
                            </p>
                            <p className="text-lg font-extrabold text-emerald-700">
                                {buoyantForce} N
                            </p>
                            <p className="text-[11px] text-slate-400">
                                Displaced: {displacedVolume.toFixed(1)} cm³
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Slider = ({ label, value, min, max, step, onChange, unit, sliderLabels, description }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void; unit: string; sliderLabels: string[]; description?: string }) => (
    <div className="space-y-2">
        <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-800">{label}</label>
            <span className="text-sm font-semibold text-slate-700">{value.toFixed(2)} {unit} {description && <span className="text-xs text-slate-500">(e.g., {description})</span>}</span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
            {sliderLabels.map((label, index) => (
                <span key={index}>{label}</span>
            ))}
        </div>
    </div>
);

export default InteractiveGame;
