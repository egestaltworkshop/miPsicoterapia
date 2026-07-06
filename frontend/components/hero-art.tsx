export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__glow" />
      <div className="hero-art__frame">
        <div className="hero-art__panel hero-art__panel--left" />
        <div className="hero-art__panel hero-art__panel--center">
          <span className="hero-art__halo" />
          <span className="hero-art__path" />
        </div>
        <div className="hero-art__panel hero-art__panel--right" />
      </div>
      <div className="hero-art__caption">
        Refugio, claridad y una salida que devuelve autonomía.
      </div>
    </div>
  );
}
