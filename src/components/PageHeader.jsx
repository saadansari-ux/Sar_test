export default function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header text-center text-white d-flex align-items-center">
      <div className="container">
        <h1 className="brand-font display-4">{title}</h1>
        <p className="lead mb-0">{subtitle}</p>
      </div>
    </section>
  );
}
