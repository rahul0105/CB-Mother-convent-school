// Reusable heading: small label on top, big title below.
export default function SectionHeading({ eyebrow, title, light = false, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`text-sm font-bold uppercase tracking-[0.18em] ${light ? "text-sun" : "text-plum"}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
