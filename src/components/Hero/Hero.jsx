import "./Hero.css";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="sub-title">Start Your Day With</p>
        <h1>
          GOOD COFFEE
          <br />
          GOOD MOOD
        </h1>
        <p className="description">
          Enjoy the perfect blend of rich aroma, premium beans and warm
          ambience.
        </p>
        <div className="hero-buttons">
          <button className="primary-btn">
            Explore Menu
          </button>
          <button className="secondary-btn">
           Our Story
          </button>
        </div>
      </div>
      <div className="hero-images">
        <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" alt="coffeecup"/>
      </div>
    </section>
  );
}

export default Hero;
