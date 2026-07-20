import { motion } from "framer-motion";

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="wrap story__grid">
        <motion.div
          className="story__art"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <div className="spit" aria-hidden="true">
            <div className="spit__rod" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div className="spit__slab" key={i} style={{ top: `${8 + i * 15}%` }} />
            ))}
            <div className="spit__flame" />
          </div>
        </motion.div>

        <div className="story__copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Story
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="sr-only">Our Story — </span>
            A Kerala kitchen that never left the Gulf behind.
          </motion.h2>

          <motion.p
            className="story__p"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Half our cooks learned mandhi in Dammam and Riyadh kitchens before
            they learned it at home. Mallu Dhaba is what happens when that
            recipe comes back to a roadside dhaba in Kerala — steel plates,
            plastic chairs, and a fire that doesn't know the difference
            between a five-star kitchen and a highway stall.
          </motion.p>

          <motion.p
            className="story__p"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            No shortcuts on the smoke, no shortcuts on the spice. Mandhi still
            goes into the pit for six hours. Shawarma still comes off a spit
            that's been turning since 6am. We just didn't bother with the
            tablecloth.
          </motion.p>

          <motion.div
            className="story__stats"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div><strong>6 hrs</strong><span>pit-roast on every mandhi</span></div>
            <div><strong>100%</strong><span>fresh, no frozen stock</span></div>
            <div><strong>2</strong><span>kitchens: Kerala &amp; Gulf trained</span></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
