import { motion } from "framer-motion";

const BRANCHES = [
  { city: "Kozhikode (Main)", addr: "NH 66, near Mavoor Road Junction", phone: "+91 90000 00001" },
  { city: "Kochi", addr: "Vytilla Hub Road, opp. Lulu Junction", phone: "+91 90000 00002" },
  { city: "Malappuram", addr: "Manjeri Bypass, next to KSRTC stand", phone: "+91 90000 00003" },
];

export default function LocationContact() {
  return (
    <section id="visit" className="visit">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Find Us</p>
          <h2><span className="sr-only">Contact — </span>Three branches, one fire.</h2>
        </div>

        <div className="visit__grid">
          <motion.div
            className="visit__map"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            aria-hidden="true"
          >
            <div className="visit__map-grid" />
            <div className="visit__map-pin" />
          </motion.div>

          <div className="visit__branches">
            {BRANCHES.map((b, i) => (
              <motion.div
                className="branch"
                key={b.city}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h3>{b.city}</h3>
                <p>{b.addr}</p>
                <a href={`tel:${b.phone.replace(/\s/g, "")}`}>{b.phone}</a>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="visit__actions">
          <a href="https://wa.me/919000000000" className="btn btn-solid" target="_blank" rel="noreferrer">WhatsApp Us</a>
          <a href="tel:+919000000000" className="btn btn-outline">Call to Order</a>
        </div>
      </div>
    </section>
  );
}
