const tiltedOrbits = [-68, -47, -25, 0, 25, 47, 68];

/** A vector interpretation of the Complexa orbital mark for large-scale use. */
export default function OrbitMark() {
  return (
    <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="home-mark" aria-hidden="true">
      <defs>
        <radialGradient id="orbit-core" cx="50%" cy="48%" r="52%">
          <stop offset="0" stopColor="var(--hero-orbit)" stopOpacity=".14" />
          <stop offset=".55" stopColor="var(--hero-orbit)" stopOpacity=".025" />
          <stop offset="1" stopColor="var(--hero-orbit)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="238" fill="url(#orbit-core)" />
      <circle cx="300" cy="300" r="236" stroke="var(--hero-orbit)" strokeWidth="2" opacity=".9" />
      <circle cx="300" cy="300" r="184" stroke="var(--hero-orbit)" strokeWidth="1.25" opacity=".42" />
      {tiltedOrbits.map((rotation) => (
        <ellipse key={rotation} cx="300" cy="300" rx="236" ry="81" stroke="var(--hero-orbit)" strokeWidth="1.35" opacity={rotation === 0 ? ".82" : ".53"} transform={`rotate(${rotation} 300 300)`} />
      ))}
      <ellipse cx="300" cy="300" rx="134" ry="236" stroke="var(--hero-orbit)" strokeWidth="1.5" opacity=".66" />
      <ellipse cx="300" cy="300" rx="72" ry="236" stroke="var(--hero-orbit)" strokeWidth="1.25" opacity=".42" />
      <circle cx="300" cy="300" r="8" fill="var(--text-espresso)" />
      <circle cx="368" cy="198" r="4" fill="var(--hero-orbit)" />
      <circle cx="180" cy="340" r="4" fill="var(--hero-orbit)" />
      <circle cx="405" cy="383" r="3" fill="var(--hero-orbit)" />
      <circle cx="262" cy="417" r="3" fill="var(--hero-orbit)" />
    </svg>
  );
}
