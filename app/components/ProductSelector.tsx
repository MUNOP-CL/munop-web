import Link from "next/link";
import MesaLibreScreen from "./MesaLibreScreen";

type Product = {
  number: string;
  status: string;
  name: string;
  headline: string;
  description: string;
  href: string;
  featured?: boolean;
  visual: "mesalibre" | "pet-food";
};

/** Display order = array order. The featured (main) product goes first. */
const products: Product[] = [
  {
    number: "002",
    featured: true,
    status: "ANDROID PILOT / PUCÓN",
    name: "MESALIBRE",
    headline: "FREE TABLES. LOCAL FLAVOR.",
    description:
      "Una app que conecta a visitantes con restaurantes locales de Pucón: mesas disponibles, promociones y lugares cercanos, todo en un mapa.",
    href: "/products/mesalibre",
    visual: "mesalibre",
  },
  {
    number: "001",
    status: "COMMERCIAL VALIDATION",
    name: "PET FOOD PLATFORM",
    headline: "ROBOTICS MEETS PET RETAIL.",
    description:
      "Una plataforma robótica de dispensación de alimento para mascotas, diseñada para explorar nuevas experiencias de compra dentro del pet shop.",
    href: "/products/pet-food-platform",
    visual: "pet-food",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function MesaLibreVisual({ number }: { number: string }) {
  return (
    <div className="product-visual product-visual--mesalibre" aria-label="MesaLibre visual conceptual">
      <span className="product-visual-code">MUNOP / PRODUCT {number}</span>
      <MesaLibreScreen />
      <span className="product-visual-status">CONCEPT VISUAL / ANDROID PILOT</span>
    </div>
  );
}

function PetFoodVisual({ number }: { number: string }) {
  return (
    <div className="product-visual" aria-label="Pet Food Platform visual conceptual">
      <span className="product-visual-code">MUNOP / PRODUCT {number}</span>
      <div className="selector-machine">
        <div className="selector-machine-brand"><b>µ</b>NOP</div>
        <div className="selector-screen">
          <small>PET FOOD</small>
          <strong>READY</strong>
          <span>START</span>
        </div>
        <div className="selector-slot" />
        <div className="selector-bowl" />
      </div>
      <span className="product-visual-status">CONCEPT VISUAL / NOT FINAL HARDWARE</span>
    </div>
  );
}

export default function ProductSelector() {
  const total = pad(products.length);

  return (
    <section className="product-selector" id="products">
      <div className="product-selector-head">
        <div>
          <p className="kicker">MUNOP / PRODUCTS</p>
          <h2>WHAT WE ARE BUILDING.</h2>
        </div>
        <div className="selector-count">{total} PRODUCTS</div>
      </div>

      <div className="product-track">
        {products.map((product, i) => (
          <article
            className={`product-slide${product.featured ? " product-slide--featured" : ""}`}
            key={product.number}
          >
            <div className="product-slide-meta">
              <span>
                PRODUCT / {product.number}
                {product.featured ? " · MAIN PROJECT" : ""}
              </span>
              <span>STATUS: {product.status}</span>
            </div>

            <div className="product-slide-body">
              <div className="product-slide-copy">
                <p className="product-name">{product.name}</p>
                <h3>{product.headline}</h3>
                <p className="product-description">{product.description}</p>

                <Link className="product-open" href={product.href}>
                  EXPLORAR PRODUCT / {product.number} <i>→</i>
                </Link>
              </div>

              {product.visual === "mesalibre" ? (
                <MesaLibreVisual number={product.number} />
              ) : (
                <PetFoodVisual number={product.number} />
              )}
            </div>

            <div className="product-slide-foot">
              <span>{pad(i + 1)}</span>
              <div className="product-position">
                <i style={{ width: `${((i + 1) / products.length) * 100}%` }} />
              </div>
              <span>{total}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
