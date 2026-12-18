import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";

const initial = { name: "", email: "", phone: "", date: "", guests: "2", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // Demo only: no backend yet. Connect to an API/email service here.
    setSent(true);
    setForm(initial);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHeader title="Contact Us" subtitle="Reserve a table or just say hello" />

      <section className="py-5">
        <div className="container py-3">
          <div className="row g-5">
            <div className="col-lg-5">
              <h3 className="brand-font mb-4">Get In Touch</h3>
              <div className="contact-info mb-4">
                <h6 className="text-gold">Address</h6>
                <p className="text-muted">123 Food Street, Karachi, Pakistan</p>
                <h6 className="text-gold">Phone</h6>
                <p className="text-muted">+92 300 1234567</p>
                <h6 className="text-gold">Email</h6>
                <p className="text-muted">hello@sartest.com</p>
                <h6 className="text-gold">Opening Hours</h6>
                <p className="text-muted mb-0">Mon - Fri: 12:00 - 23:00<br />Sat - Sun: 11:00 - 00:00</p>
              </div>
              <div className="ratio ratio-4x3 rounded-4 overflow-hidden shadow-sm">
                <iframe
                  title="Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=66.95%2C24.80%2C67.20%2C24.95&layer=mapnik"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm p-4">
                <h3 className="brand-font mb-4">Book a Table</h3>
                {sent && (
                  <div className="alert alert-success" role="alert">
                    Thank you! We received your request and will contact you soon.
                  </div>
                )}
                <form onSubmit={onSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input className="form-control" name="name" value={form.name} onChange={onChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" name="email" value={form.email} onChange={onChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone</label>
                      <input className="form-control" name="phone" value={form.phone} onChange={onChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Date</label>
                      <input type="date" className="form-control" name="date" value={form.date} onChange={onChange} required />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Guests</label>
                      <select className="form-select" name="guests" value={form.guests} onChange={onChange}>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Message</label>
                      <textarea rows="4" className="form-control" name="message" value={form.message} onChange={onChange}></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-gold btn-lg w-100">Send Request</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
