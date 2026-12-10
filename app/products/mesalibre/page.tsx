import type { Metadata } from "next";
import Link from "next/link";
import MesaLibreScreen from "../../components/MesaLibreScreen";

export const metadata: Metadata = {
  title: "MesaLibre — Product 002 | MUNOP",
  description:
    "MesaLibre conecta a visitantes con restaurantes locales de Pucón: mesas disponibles, promociones y lugares cercanos en un mapa.",
};

const capabilities = [
  ["MAP", "Restaurantes cercanos desde tu ubicación"],
  ["AVAILABILITY", "Mesas libres visibles de un vistazo"],
  ["PROMOTIONS", "Ofertas locales en el momento justo"],
  ["OWNERS", "Cada negocio gestiona su propio perfil"],
];

const steps = [
  ["01", "EXPLORA", "El mapa se abre en tu ubicación y muestra los restaurantes cercanos."],
  ["02", "ELIGE", "Revisa qué lugares tienen mesas libres y promociones activas."],
  ["03", "DISFRUTA", "Llega directo al lugar y vive la oferta local de Pucón."],
];

const PILOT_MAILTO =
  "mailto:contacto@munop.cl?subject=MesaLibre%20-%20Inter%C3%A9s%20en%20piloto";

export default function MesaLibrePage() {
  return (
    <main className="mesalibre-page">
      <header>
        <Link className="logo" href="/" aria-label="Volver a MUNOP">
          <b>µ</b>NOP
        </Link>

        <div className="header-code">
          MUNOP / PRODUCT 002
          <br />
          MESALIBRE
        </div>

        <nav>
          <Link href="/">MUNOP</Link>
          <a href="#platform">PLATFORM</a>
          <a href="#pilot">PILOT</a>
          <a className="contact" href="mailto:contacto@munop.cl">
            CONTACTO ↗
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-watermark">µ</div>

        <div className="hero-main">
          <div className="system-line">
            <span>PRODUCT / 002 · MAIN PROJECT</span>
            <span>STATUS: ANDROID PILOT</span>
          </div>

          <p className="kicker">MESALIBRE BY µNOP</p>

          <h1>
            VISITORS
            <br />
            <span>MEET</span>
            <br />
            LOCAL TABLES.
          </h1>

          <p className="lead">
            Conectamos visitantes con la oferta local: una app para descubrir
            restaurantes de Pucón, ver su disponibilidad y sus promociones.
          </p>

          <div className="actions">
            <a className="primary" href="#platform">
              CONOCER EL PROYECTO <i>→</i>
            </a>
            <a className="secondary" href={PILOT_MAILTO}>
              SUMAR MI RESTAURANTE
            </a>
          </div>
        </div>

        <div className="product-stage product-stage--mesalibre">
          <div className="stage-label">
            <span>MUNOP / CONCEPT VISUAL</span>
            <span>PRODUCT / 002</span>
          </div>

          <MesaLibreScreen size="large" />

          <div className="stage-foot">
            <span>ANDROID APP / PILOT V1</span>
            <span>PUCÓN · CHILE</span>
          </div>
        </div>
      </section>

      <section className="ticker">
        <span>MUNOP</span><i>µ</i>
        <span>PRODUCT / 002</span><i>µ</i>
        <span>PUCÓN</span><i>µ</i>
        <span>LOCAL TOURISM</span><i>µ</i>
        <span>MESALIBRE</span>
      </section>

      <section className="manifesto" id="platform">
        <aside>
          <span>002</span>
          <p>MUNOP<br />MESALIBRE</p>
        </aside>
        <div>
          <p className="kicker">WHAT WE ARE BUILDING</p>
          <h2>UNA PLATAFORMA PARA DESCUBRIR Y <em>DISFRUTAR PUCÓN.</em></h2>
          <p className="manifesto-copy">
            MesaLibre conecta a visitantes con restaurantes locales y facilita
            el descubrimiento de lugares, disponibilidad y promociones. Juntos
            impulsamos el turismo local.
          </p>
        </div>
      </section>

      <section className="capabilities">
        {capabilities.map(([name, text], i) => (
          <article key={name}>
            <span>0{i + 1}</span>
            <h3>{name}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="operation">
        <div className="operation-title">
          <p className="kicker">HOW IT WORKS / V1</p>
          <h2>OPEN<br />THE MAP.<br /><span>FIND</span><br />YOUR TABLE.</h2>
        </div>
        <div className="steps">
          {steps.map(([n, title, text]) => (
            <article key={n}>
              <span>{n}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="prototype">
        <div className="prototype-code">
          <span>APP_STATUS</span><strong>ANDROID PILOT</strong>
          <span>MULTI_DEVICE_SYNC</span><strong>IN DEVELOPMENT</strong>
          <span>FIRST_CITY</span><strong>PUCÓN</strong>
        </div>
        <div>
          <p className="kicker">REAL APP / CURRENT STATE</p>
          <h2>THE APP<br />ALREADY <span>RUNS.</span></h2>
          <p>
            El piloto funciona en Android: mapa con tu ubicación, restaurantes
            con su logo, mesas disponibles y un espacio para que cada dueño
            gestione su negocio. La sincronización entre dispositivos está en
            desarrollo.
          </p>
        </div>
      </section>

      <section className="pilot" id="pilot">
        <div className="pilot-mark">µ</div>
        <p className="kicker">PILOT PROGRAM / RESTAURANTS</p>
        <h2>BUSCAMOS<br /><span>RESTAURANTES</span><br />EN PUCÓN.</h2>
        <p>
          Si tienes un restaurante en Pucón y quieres que los visitantes
          encuentren tus mesas libres y promociones, conversemos.
        </p>
        <a href={PILOT_MAILTO}>
          QUIERO SUMAR MI RESTAURANTE <i>→</i>
        </a>
      </section>

      <footer>
        <Link className="logo footer-logo" href="/"><b>µ</b>NOP</Link>
        <p>PRODUCT / 002 · MESALIBRE</p>
        <a href="mailto:contacto@munop.cl">contacto@munop.cl</a>
        <small>ANDROID PILOT · PUCÓN</small>
      </footer>
    </main>
  );
}
