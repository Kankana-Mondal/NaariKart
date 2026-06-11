

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'items-start';

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
          <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
          {eyebrow}
        </div>
      ) : null}

      <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-brown">
        {title}
      </h2>

      {subtitle ? (
        <p className="text-sm sm:text-base leading-relaxed text-brown/70 max-w-2xl">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

