import density_image from '../assets/density_comparision.png'

const Part3 = () => {
    return (
        <section
            className="max-w-6xl mx-auto px-6 sm:px-10 py-5 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <header className="space-y-3">
                    <h2
                        className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
                    >
                        Density decides everything
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 leading-[1.75]">
                        Density means, <strong>how tightly mass is packed into a volume</strong>. Imagine 100 people living in a <strong className="font-semibold text-slate-800">1 sq. kilometer</strong> town versus 100 people spread across a <strong className="font-semibold text-slate-800">10 sq. kilometer</strong> city, eventually the smaller town is much denser.
                    </p>
                </header>

                <blockquote className="bg-orange-50/80 border-orange-600 rounded-2xl p-5 sm:p-6 space-y-1.5 shadow-xs">
                    <p className="text-sm font-bold text-orange-800">
                        Formula
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                        Density = Mass ÷ Volume
                    </p>
                </blockquote>

                <div className="space-y-3">
                    <p className="font-medium text-slate-800">
                        Comparing the density of the object with the density of the fluid:
                    </p>
                    <ul className="space-y-2.5 text-slate-600 leading-relaxed">
                        <li className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-600" />
                            <span>
                                <strong className="font-semibold text-slate-800">Denser than the fluid:</strong> Gravity wins, so the object sinks.
                            </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-600" />
                            <span>
                                <strong className="font-semibold text-slate-800">Less dense than the fluid:</strong> Buoyancy wins, so the object floats.
                            </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-600" />
                            <span>
                                <strong className="font-semibold text-slate-800">Equal to the fluid:</strong> Forces balance out, so the object stays suspended mid-fluid.
                            </span>
                        </li>
                    </ul>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3'>
                    <div className="bg-slate-50/70 rounded-2xl p-4 space-y-1.5">
                        <h2 className="font-bold text-slate-900 flex items-center gap-2">
                            Wood
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Density of wood ≈ 0.6–0.9 g/cm³<br/>
                            Density of water = 1.0 g/cm³ <br/>
                            So, wood floats.
                        </p>
                    </div>
                    <div className="bg-slate-50/70 rounded-2xl p-4 space-y-1.5">
                        <h2 className="font-bold text-slate-900 flex items-center gap-2">
                            Steel
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Density of steel ≈ 7.8 g/cm³<br/>
                            Density of water = 1.0 g/cm³ <br/>
                            So, steel sinks.
                        </p>
                    </div>

                </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
                <figure className="space-y-4">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                        <img
                            className="w-full h-auto object-contain transition-transform duration-500 hover:scale-105"
                            src={density_image}
                            alt="density comparison of two objects"
                            loading="lazy"
                        />
                    </div>
                    <figcaption className="text-sm text-center text-slate-500 italic px-2">
                        Same volume, different mass: tightly packed particles create higher density and greater weight.
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};

export default Part3;
