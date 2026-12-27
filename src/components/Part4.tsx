import ship_image from "../assets/ship.png"

const Part4 = () => {
    return (
        <section
            className="max-w-6xl mx-auto px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
            <div className="lg:col-span-5">
                <figure className="space-y-4">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm bg-slate-50">
                        <img
                            className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                            src={ship_image}
                            alt="Ship Cartoon"
                            loading="lazy"
                        />
                    </div>
                    <figcaption className="text-sm text-center text-slate-500 italic px-2">
                       A wide, hollow hull displaces a huge volume of water, creating enough upward buoyant force to carry thousands of tons of steel and cargo.
                    </figcaption>
                </figure>
            </div>

            <div className="lg:col-span-7 space-y-6">
                <header className="space-y-3">
                    <h2
                        id="archimedes-heading"
                        className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
                    >
                        Why a steel ship floats
                    </h2>
                </header>
                <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                    <p>
                        A solid steel cube sinks. A steel ship floats. The difference is shape.
                    </p>
                    <p>
                        A ship is mostly hollow. Its average density (steel + all the air inside) is less than the density of water. It only needs to sink far enough to displace a volume of water whose weight equals the ship’s total weight, then buoyancy balances weight and the ship rides on the surface.
                    </p>
                </div>
                <blockquote className="bg-indigo-50/80 rounded-2xl p-5 sm:p-6 space-y-1.5 shadow-xs">
                    <p className="text-base sm:text-lg text-slate-900 leading-relaxed">
                        Floating objects push aside just enough fluid so that the weight of that fluid equals their own weight. The rest of the object stays above the surface.
                    </p>
                </blockquote>
            </div>
        </section>
    )
}

export default Part4