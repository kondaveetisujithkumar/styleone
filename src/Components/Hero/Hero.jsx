import heroImage from '../../Assets/hero-fashion.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-kicker">NEW SEASON</p>
        <h1>Everyday style, redefined.</h1>
        <p className="hero-subtitle">
          Timeless silhouettes crafted for effortless daily wear.
        </p>
        <a href="#popular" className="hero-cta">
          Shop Collection
        </a>
      </div>
      <div className="hero-media">
        <img
          src={heroImage}
          alt="Model wearing a tailored camel coat and cream knitwear"
        />
      </div>
    </section>
  );
}
