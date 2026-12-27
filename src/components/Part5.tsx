import egg_image from '../assets/egg_in_glass.png'

const examples = [
  {
    name: 'Fresh Water',
    density: '1.0 g/cm³',
    effect: 'Baseline buoyancy; dense objects sink easily.',
  },
  {
    name: 'Dead Sea (Salt Water)',
    density: '1.24 g/cm³',
    effect: 'Higher density pushes upward harder—people float effortlessly.',
  },
  {
    name: 'Liquid Mercury',
    density: '13.6 g/cm³',
    effect: 'Extreme density lets even solid iron float on the surface.',
  },
];

const Part5 = () => {
  return (
    <section
      className="max-w-6xl mx-auto px-6 sm:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
    >
      <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
        <header className="space-y-3">
          <h2
            id="changing-fluid-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            Try Changing the fluid
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            So whether something sinks or floats isn’t just about the object, but it’s a tug-of-war with the fluid around it. The <strong>exact same object can sink in one liquid and float high in another</strong>.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {examples.map((fluid) => (
            <div
              key={fluid.name}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1.5"
            >
              <p className="text-sm font-bold text-slate-500">
                {fluid.name}
              </p>
              <p className="text-xl font-extrabold text-slate-700">
                {fluid.density}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {fluid.effect}
              </p>
            </div>
          ))}
        </div>

        <blockquote className="bg-slate-50/80 rounded-2xl p-5 sm:p-6 space-y-1.5">
          <p className="text-base sm:text-lg text-slate-900 leading-relaxed">
            A denser fluid packs more weight into every cupful displaced, so an object needs to push aside <strong className="font-semibold text-slate-900">less fluid</strong> to support its own weight and stays higher above the surface.
          </p>
        </blockquote>
      </div>

      <div className="lg:col-span-5 order-1 lg:order-2">
        <figure className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm bg-slate-50">
            <img
              className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              src={egg_image}
              alt="egg floating in dense salt water."
              loading="lazy"
            />
          </div>
          <figcaption className="text-sm text-center text-slate-500 italic px-2">
            Because salty water is denser than fresh water, a smaller submerged volume generates enough buoyant force to keep a egg high afloat.
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Part5;
