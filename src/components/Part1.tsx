import bottle from '../assets/bottle_floating.png';

const Part1 = () => {
    return (
        <section className="max-w-6xl mx-auto px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
                <div className="space-y-4">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Observe that...
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                        When a wooden block is dropped in water, it rests on the surface. Drop a steel nail and it plunges straight to the bottom, even though gravity pulls down on both.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        So, whether an object floats or sinks comes down to a tug-of-war between <span className="font-semibold text-gray-900">two competing vertical forces</span>:
                    </p>
                </div>

                <div className="bg-red-50/70 rounded-2xl p-4 space-y-1.5">
                    <h2 className="font-bold text-red-900 flex items-center gap-2">
                        Gravity (Weight)
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        Pulls the object <span className="font-medium text-gray-800">downward</span> based on its total mass.
                    </p>
                </div>

                <div className="bg-orange-50/70 rounded-2xl p-4 space-y-1.5">
                    <h2 className="font-bold text-orange-900 flex items-center gap-2">
                        Buoyant Force
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        Pushes the object <span className="font-medium text-gray-800">upward</span> based on the volume of water it displaces.
                    </p>
                </div>
                <p className="text-gray-600 leading-relaxed">
                    & <strong>Whichever force is larger decides the fate</strong> of the object.
                </p>
            </div>

            <div className="lg:col-span-5">
                <figure className="space-y-4">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                        <img
                            className="w-full h-auto object-contain transition-transform duration-500 hover:scale-105"
                            src={bottle}
                            alt="bottle floating on water waves"
                        />
                    </div>
                    <figcaption className="text-xs text-center text-slate-500 font-serif italic">
                        An object floats when upward buoyant force balances its downward weight.
                    </figcaption>
                </figure>
            </div>

        </section>

    );
};

export default Part1;
