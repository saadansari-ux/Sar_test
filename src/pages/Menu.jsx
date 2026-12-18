import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { menuItems, categories } from "../data.js";

export default function Menu() {
  const [active, setActive] = useState("All");
  const items = active === "All" ? menuItems : menuItems.filter((m) => m.cat === active);

  return (
    <>
      <PageHeader title="Our Menu" subtitle="Freshly prepared, full of flavour" />

      <section className="py-5">
        <div className="container py-3">
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={"btn rounded-pill px-4 " + (active === c ? "btn-gold" : "btn-outline-dark")}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {items.map((m) => (
              <div className="col-sm-6 col-lg-4" key={m.id}>
                <div className="card dish-card h-100 border-0 shadow-sm">
                  <img src={m.image} className="card-img-top" alt={m.name} loading="lazy" />
                  <div className="card-body">
                    <span className="badge text-bg-light mb-2">{m.cat}</span>
                    <div className="d-flex justify-content-between align-items-start">
                      <h5 className="brand-font">{m.name}</h5>
                      <span className="price">${m.price.toFixed(2)}</span>
                    </div>
                    <p className="text-muted mb-0">{m.desc}</p>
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
