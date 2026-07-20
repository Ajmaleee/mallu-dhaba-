import { motion } from "framer-motion";

const TILES = [
  { label: "The Pit", tone: "copper", size: "lg" },
  { label: "Shawarma Spit", tone: "ink", size: "sm" },
  { label: "Steel & Spice", tone: "gold", size: "sm" },
  { label: "Mandhi Rice", tone: "curry", size: "md" },
  { label: "Table for the Family", tone: "chilli", size: "sm" },
  { label: "Charcoal Alfaham", tone: "ink", size: "md" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Gallery Experience</p>
          <h2><span className="sr-only">Gallery — </span>The kitchen, the fire, the crowd.</h2>
        </div>

        <div className="gallery__grid">
          {TILES.map((t, i) => (
            <motion.div
              className={`gtile gtile--${t.tone} gtile--${t.size}`}
              key={t.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.03 }}
            >
              <span className="gtile__label">{t.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
