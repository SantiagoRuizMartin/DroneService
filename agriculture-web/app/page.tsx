import QuoteForm from "./components/quote-form";

const services = [
  {
    title: "Mapeo de terrenos",
    description: "Obtén una vista aérea de tu finca y de los límites de tus lotes.",
  },
  {
    title: "Monitoreo de cultivos",
    description: "Observa el estado de tus cultivos para apoyar las inspecciones en campo.",
  },
  {
    title: "Aplicaciones agrícolas",
    description: "Contáctanos para conocer los servicios de aplicación disponibles.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="navigation">
        <a className="brand" href="/">AgroDrone</a>
        <a href="#contact">Contáctanos</a>
      </header>

      <section className="hero">
        <p className="eyebrow">Servicios con drones para la agricultura</p>
        <h1>Una visión más clara de tus campos.</h1>
        <p>
          Información aérea y servicios con drones para ayudarte a planificar
          tu próxima operación agrícola.
        </p>
        <a className="button" href="#contact">Solicita una cotización</a>
      </section>

      <section className="section" aria-labelledby="services-title">
        <h2 id="services-title">Nuestros servicios</h2>

        <div className="services">
          {services.map((service) => (
            <article className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2>Cuéntanos sobre tu finca</h2>
        <p>
          Comparte la ubicación, el cultivo y el tamaño aproximado de tu terreno
          para que podamos conocer tus necesidades.
        </p>
        <QuoteForm />
      </section>
    </main>
  );
}
