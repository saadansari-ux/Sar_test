import { Link } from "react-router-dom";
import { heroImage, specials } from "../data.js";

const features = [
  { icon: "🍃", title: "Fresh Ingredients", text: "Sourced daily from local farms and markets." },
  { icon: "👨‍🍳", title: "Expert Chefs", text: "Passionate cooks with years of experience." },
  { icon: "🕯️", title: "Cozy Ambience", text: "A warm space for family and friends." },
];

export default function Home() {
  return (
    <>
      <section
        className="hero d-flex align-items-center text-white"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(${heroImage})` }}
      >
        <div className="container text-center">
          <p className="text-gold text-uppercase letter-spaced mb-2">Welcome to</p>
          <h1 className="brand-font display-2 fw-bold">
            SAR <span className="text-gold">Test</span> Restaurant
          </h1>
          <p className="lead mx-auto hero-text my-4">
            Delicious food, made with love. Join us for an unforgettable dining experience.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <Link to="/menu" className="btn btn-gold btn-lg">View Menu</Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg">Reserve a Table</Link>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container py-4">
          <div className="row g-4 text-center">
            {features.map((f) => (
              <div className="col-md-4" key={f.title}>
                <div className="feature-card h-100 p-4">
                  <div className="feature-icon mb-3">{f.icon}</div>
                  <h5 className="brand-font">{f.title}</h5>
                  <p className="text-muted mb-0">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-cream">
        <div className="container py-4">
          <div className="text-center mb-5">
            <p className="text-gold text-uppercase letter-spaced mb-1">Chef's Choice</p>
            <h2 className="brand-font">Today's Specials</h2>
          </div>
          <div className="row g-4">
            {specials.map((s) => (
              <div className="col-md-4" key={s.id}>
                <div className="card dish-card h-100 border-0 shadow-sm">
                  <img src={s.image} className="card-img-top" alt={s.name} loading="lazy" />
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <h5 className="brand-font">{s.name}</h5>
                      <span className="price">${s.price.toFixed(2)}</span>
                    </div>
                    <p className="text-muted mb-0">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/menu" className="btn btn-dark px-4">See Full Menu</Link>
          </div>
        </div>
      </section>

      <section className="cta text-white text-center py-5">
        <div className="container py-3">
          <h2 className="brand-font mb-3">Hungry? Let's Get You a Table.</h2>
          <p className="mb-4">Book online and we'll have your favourite spot ready.</p>
          <Link to="/contact" className="btn btn-gold btn-lg">Book Now</Link>
        </div>
      </section>
    </>
  );
}
