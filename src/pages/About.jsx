import PageHeader from "../components/PageHeader.jsx";
import { aboutImage } from "../data.js";

const stats = [
  { n: "12+", l: "Years of Experience" },
  { n: "50+", l: "Signature Dishes" },
  { n: "10k+", l: "Happy Guests" },
  { n: "15", l: "Team Members" },
];

const team = [
  { name: "Chef Ahmed", role: "Head Chef", img: "photo-1577219491135-ce391730fb2c" },
  { name: "Sara Khan", role: "Pastry Chef", img: "photo-1583394293214-28ded15ee548" },
  { name: "Omar Ali", role: "Restaurant Manager", img: "photo-1560250097-0b93528c311a" },
];

export default function About() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Our story, our passion, our people" />

      <section className="py-5">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img src={aboutImage} alt="Restaurant interior" className="img-fluid rounded-4 shadow" />
            </div>
            <div className="col-lg-6">
              <p className="text-gold text-uppercase letter-spaced mb-1">Our Story</p>
              <h2 className="brand-font mb-3">A Table Where Everyone Belongs</h2>
              <p className="text-muted">
                SAR Test started with a simple idea: serve honest food made from fresh ingredients in a
                place that feels like home. Over the years we have grown from a small kitchen into a
                favourite spot for families, friends and food lovers.
              </p>
              <p className="text-muted">
                Every dish is prepared in-house, from our bread to our sauces. We believe good food
                brings people together, and we work hard to make every visit special.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row text-center g-4">
            {stats.map((s) => (
              <div className="col-6 col-md-3" key={s.l}>
                <h2 className="brand-font text-gold">{s.n}</h2>
                <p className="mb-0 text-white-50">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <p className="text-gold text-uppercase letter-spaced mb-1">Meet The Team</p>
            <h2 className="brand-font">The People Behind The Food</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {team.map((t) => (
              <div className="col-sm-6 col-lg-4" key={t.name}>
                <div className="card team-card border-0 shadow-sm text-center h-100">
                  <img
                    src={`https://images.unsplash.com/${t.img}?auto=format&fit=crop&w=600&h=600&q=70`}
                    className="card-img-top"
                    alt={t.name}
                    loading="lazy"
                  />
                  <div className="card-body">
                    <h5 className="brand-font mb-0">{t.name}</h5>
                    <small className="text-muted">{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
