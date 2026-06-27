import "../styles/Hero.css";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <span className="hero-badge">
          AI-Powered Dermatology
        </span>

        <h1>
          AI Powered Skin
          <br />
          Disease Detection
        </h1>

        <p>
          Upload a skin image and receive instant AI-powered
          analysis with confidence scoring, disease insights,
          and precaution recommendations.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Analyze Skin
          </button>

          <button className="secondary-btn">
            View Conditions
          </button>
        </div>

      </div>

      <div className="hero-image">

        <div className="scan-circle"></div>

        <div className="scan-circle small"></div>

        <div className="scan-card">
          <span>🩺</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;