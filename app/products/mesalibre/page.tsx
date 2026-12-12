import { Fragment } from "react";
import type { Metadata } from "next";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import MesaLibreScreen from "../../components/MesaLibreScreen";
import PilotInterestForm from "../../components/PilotInterestForm";

export const metadata: Metadata = {
  title: "MesaLibre — Producto 002 | MUNOP",
  description:
    "MesaLibre conecta a visitantes con restaurantes de Pucón: mapa, mesas libres y promociones. Piloto Android desde el 2 de enero de 2027.",
};

type Capability = { name: string; text: string; note?: string; tag?: string };

const capabilities: Capability[] = [
  { name: "MAPA", text: "Restaurantes cercanos, con el mapa centrado en tu ubicación." },
  { name: "MESAS LIBRES", text: "Cada dueño actualiza sus mesas libres desde la app y tú las ves en el mapa." },
  { name: "PROMOCIONES", text: "Cada restaurante publica sus propias promociones." },
  {
    name: "DUEÑOS",
    text: "Cada local gestiona su perfil, logo, mesas y promociones desde “Mi negocio”. MUNOP aprueba cada restaurante antes de publicarlo.",
  },
  {
    name: "PERSONAS CERCA",
    tag: "NUEVO",
    text: "Mira cuánta gente con la app está cerca de tu local ahora, a 1 km y a 5 km.",
    note: "Solo conteos · ubicación redondeada a ~100 m · nada se guarda",
  },
];

const steps = [
  ["01", "EXPLORA", "El mapa se abre en tu ubicación y muestra los restaurantes cercanos."],
  ["02", "ELIGE", "Revisa qué lugares tienen mesas libres y promociones activas."],
  ["03", "DISFRUTA", "Llega directo al lugar y vive la oferta local de Pucón."],
];

/** Current state of the app. `pending` marks what isn't available yet. */
const status: { key: string; value: string; pending?: boolean }[] = [
  { key: "ESTADO_APP", value: "PILOTO ANDROID" },
  { key: "PERSONAS_CERCA", value: "ACTIVO" },
  { key: "SINCRONIZACIÓN", value: "EN DESARROLLO", pending: true },
  { key: "IPHONE", value: "PRÓXIMAMENTE", pending: true },
  { key: "RESERVAS", value: "FUTURO", pending: true },
  { key: "PRIMERA_CIUDAD", value: "PUCÓN" },
];

/** Pilot offer: half price for everyone from 2 to 16 January 2027. Update after that. */
const PILOT_OFFER = [
  ["INICIO DEL PILOTO", "2 ENE 2027"],
  ["DEL 2 AL 16 DE ENERO", "50% DE DESCUENTO"],
];

export default function MesaLibrePage() {
  return (
    <main className="mesalibre-page">
      <SiteHeader
        code={["MUNOP / PRODUCTO 002", "MESALIBRE"]}
        links={[
          { label: "MUNOP", href: "/" },
          { label: "PLATAFORMA", href: "#platform" },
          { label: "ESTADO", href: "#estado" },
          { label: "PILOTO", href: "#pilot" },
        ]}
      />

      <section className="hero" id="top">
        <div className="hero-watermark">µ</div>

        <div className="hero-main">
          <div className="system-line">
            <span>PRODUCTO / 002 · PROYECTO PRINCIPAL</span>
            <span>ESTADO: PILOTO ANDROID</span>
          </div>

          <p className="kicker">MESALIBRE BY µNOP</p>

          <h1>
            MESAS
            <br />
            <span>LIBRES,</span>
            <br />
            SABOR LOCAL.
          </h1>

          <p className="lead">
            Conectamos visitantes con la oferta local: una app para descubrir
            restaurantes de Pucón, ver sus mesas libres y sus promociones.
          </p>

          <div className="actions">
            <a className="primary" href="#platform">
              CONOCER EL PROYECTO <i>→</i>
            </a>
            <a className="secondary" href="#pilot">
              SUMAR MI RESTAURANTE
            </a>
          </div>
        </div>

        <div className="product-stage product-stage--mesalibre">
          <div className="stage-label">
            <span>MUNOP / VISUAL CONCEPTUAL</span>
            <span>PRODUCTO / 002</span>
          </div>

          <MesaLibreScreen size="large" />

          <div className="stage-foot">
            <span>DATOS DE EJEMPLO</span>
            <span>PUCÓN · CHILE</span>
          </div>
        </div>
      </section>

      <section className="ticker">
        <span>MUNOP</span><i>µ</i>
        <span>PRODUCTO / 002</span><i>µ</i>
        <span>PUCÓN</span><i>µ</i>
        <span>TURISMO LOCAL</span><i>µ</i>
        <span>MESALIBRE</span>
      </section>

      <section className="manifesto" id="platform">
        <aside>
          <span>002</span>
          <p>MUNOP<br />MESALIBRE</p>
        </aside>
        <div>
          <p className="kicker">QUÉ ESTAMOS CONSTRUYENDO</p>
          <h2>UNA PLATAFORMA PARA DESCUBRIR Y <em>DISFRUTAR PUCÓN.</em></h2>
          <p className="manifesto-copy">
            MesaLibre muestra en un mapa los restaurantes de Pucón con mesas
            libres y promociones activas. Cada dueño mantiene su información al
            día desde la app, y MUNOP aprueba cada local antes de publicarlo.
          </p>
        </div>
      </section>

      <section className="capabilities capabilities--five">
        {capabilities.map(({ name, text, note, tag }, i) => (
          <article key={name} className={tag ? "is-new" : undefined}>
            <span>0{i + 1}{tag ? ` · ${tag}` : ""}</span>
            <h3>{name}</h3>
            <p>{text}</p>
            {note && <small>{note}</small>}
          </article>
        ))}
      </section>

      <section className="operation">
        <div className="operation-title">
          <p className="kicker">CÓMO FUNCIONA / V1</p>
          <h2>ABRE<br />EL MAPA.<br /><span>ENCUENTRA</span><br />TU MESA.</h2>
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

      <section className="prototype" id="estado">
        <div className="prototype-code">
          {status.map(({ key, value, pending }) => (
            <Fragment key={key}>
              <span>{key}</span>
              <strong className={pending ? "is-pending" : undefined}>{value}</strong>
            </Fragment>
          ))}
        </div>
        <div>
          <p className="kicker">ESTADO ACTUAL / PILOTO</p>
          <h2>LA APP<br />YA <span>FUNCIONA.</span></h2>
          <p>
            El piloto funciona en Android: mapa centrado en tu ubicación,
            restaurantes con su logo, mesas libres, promociones y “Mi negocio”
            para cada dueño. “Personas cerca” ya funciona entre teléfonos; los
            datos de restaurantes, mesas y promociones todavía se guardan en
            cada teléfono, y la sincronización está en desarrollo.
          </p>
        </div>
      </section>

      <section className="pilot" id="pilot">
        <div className="pilot-mark">µ</div>
        <p className="kicker">PROGRAMA PILOTO / RESTAURANTES</p>
        <h2>BUSCAMOS<br /><span>RESTAURANTES</span><br />EN PUCÓN.</h2>
        <dl className="pilot-offer">
          {PILOT_OFFER.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p>
          Si tienes un restaurante en Pucón y quieres que los visitantes
          encuentren tus mesas libres y promociones, déjanos tus datos y te
          contactamos.
        </p>
        <PilotInterestForm />
      </section>

      <SiteFooter tagline="PRODUCTO / 002 · MESALIBRE" note="PILOTO ANDROID · PUCÓN" />
    </main>
  );
}
