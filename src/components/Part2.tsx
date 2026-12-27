import human_floating from '../assets/human_floating_in_sea.png';

const Part2 = () => {
  return (
    <section
      className="max-w-6xl mx-auto px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
    >
      <div className="lg:col-span-5">
        <figure className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm bg-slate-50">
            <img
              className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              src={human_floating}
              alt="human floating on water"
              loading="lazy"
            />
          </div>
          <figcaption className="text-sm text-center text-slate-500 italic px-2">
            Object with more area in contact with water displaces more fluid, resulting in a larger buoyant force.
          </figcaption>
        </figure>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <header className="space-y-3">
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            Archimedes’ principle
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            More than two thousand years ago, Archimedes noticed something simple but powerful,
          </p>
        </header>

        <blockquote className="bg-emerald-50/80 rounded-2xl p-5 sm:p-6 space-y-1.5 shadow-xs">
          <p className="text-sm font-bold text-emerald-800">
            Archimedes discovered that:
          </p>
          <p className="text-xl sm:text-2xl font-bold text-slate-900">
            Buoyant force = weight of the fluid displaced
          </p>
        </blockquote>

        <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          <p>
            If you push an object underwater, it shoves some fluid out of the way. That displaced fluid has a weight, and the fluid pushes back on the object with <strong className="font-semibold text-slate-800">exactly that much upward force</strong>.
          </p>
          <p>
            The buoyant force does not depend on the object’s material, but only on the <strong className="font-semibold text-slate-800">volume of fluid it displaces</strong> and the <strong className="font-semibold text-slate-800">density of the fluid</strong>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Part2;
