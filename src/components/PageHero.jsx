export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-gradient-to-b from-sky to-white border-b border-sky">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 sm:py-20">
        {eyebrow && (
          <span className="text-runway font-mono text-xs tracking-widest uppercase">{eyebrow}</span>
        )}
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink mt-2">
          {title}
        </h1>
        {subtitle && <p className="text-slate mt-4 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
