const chips = [
  { name: "Café Lago", free: true },
  { name: "Parrilla", free: true },
  { name: "Volcán", free: false },
];

const pins = [
  { code: "CL", free: true, top: "26%", left: "24%" },
  { code: "PA", free: true, top: "50%", left: "62%" },
  { code: "VO", free: false, top: "70%", left: "30%" },
];

/** Concept visual of the MesaLibre app: chip bar, map and availability pins. */
export default function MesaLibreScreen({ size = "default" }: { size?: "default" | "large" }) {
  return (
    <div className={`ml-phone${size === "large" ? " ml-phone--large" : ""}`}>
      <div className="ml-phone-bar">
        <span className="ml-phone-brand">MesaLibre</span>
        <span className="ml-phone-place">PUCÓN</span>
      </div>

      <div className="ml-chips">
        {chips.map((chip) => (
          <i key={chip.name} className={chip.free ? "is-free" : "is-full"}>
            {chip.name}
          </i>
        ))}
      </div>

      <div className="ml-map">
        <span className="ml-lake" />
        <span className="ml-road ml-road--a" />
        <span className="ml-road ml-road--b" />
        {pins.map((pin) => (
          <span
            key={pin.code}
            className={`ml-pin ${pin.free ? "ml-pin--free" : "ml-pin--full"}`}
            style={{ top: pin.top, left: pin.left }}
          >
            {pin.code}
          </span>
        ))}
        <span className="ml-me" style={{ top: "44%", left: "42%" }} />
      </div>

      <div className="ml-phone-foot">
        <b>2</b> CON MESAS LIBRES
      </div>
    </div>
  );
}
