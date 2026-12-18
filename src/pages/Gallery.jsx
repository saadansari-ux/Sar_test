import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { galleryImages } from "../data.js";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <PageHeader title="Gallery" subtitle="A taste of what awaits you" />

      <section className="py-5">
        <div className="container py-3">
          <div className="row g-3">
            {galleryImages.map((src, i) => (
              <div className="col-6 col-md-4" key={i}>
                <div className="gallery-item" onClick={() => setSelected(src)} role="button">
                  <img src={src} alt={`Gallery ${i + 1}`} className="img-fluid" loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button
            className="btn-close btn-close-white lightbox-close"
            aria-label="Close"
            onClick={() => setSelected(null)}
          ></button>
          <img src={selected.replace("w=800", "w=1400")} alt="Selected" />
        </div>
      )}
    </>
  );
}
