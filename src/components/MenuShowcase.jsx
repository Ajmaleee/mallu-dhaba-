import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MENU = {
  "Mandhi": [
    { name: "Chicken Mandhi", desc: "Slow-smoked chicken over saffron rice, dhaba-spiced yoghurt on the side.", price: 249, badge: "Bestseller" },
    { name: "Mutton Mandhi", desc: "Bone-in mutton, pit-roasted six hours, served with hot chikku chutney.", price: 429 },
    { name: "Special Mandhi Platter", desc: "Chicken + mutton, full leg, two curries, laban, for the whole table.", price: 899, badge: "For 3-4" },
  ],
  "Grills & Alfaham": [
    { name: "Alfaham (Half)", desc: "Charcoal-grilled chicken, house Gulf marinade, char without burn.", price: 219 },
    { name: "Alfaham (Full)", desc: "Whole bird, same fire, more for the table.", price: 399, badge: "Chef's Pick" },
    { name: "Arabian Mixed Grill", desc: "Kebab, tikka, wings, alfaham — one board, every fire.", price: 549 },
  ],
  "Shawarma": [
    { name: "Chicken Shawarma Roll", desc: "Spit-turned chicken, garlic sauce, pickled turnip, wrapped hot.", price: 99, badge: "Bestseller" },
    { name: "Shawarma Plate", desc: "Loaded plate — fries, hummus, extra meat off the spit.", price: 189 },
    { name: "Mutton Shawarma Roll", desc: "Slow-turned mutton, tahini, chilli oil.", price: 139 },
  ],
  "Combos": [
    { name: "Family Combo (4-5 pax)", desc: "2 Mandhi platters, alfaham, shawarma rolls, juice for the table.", price: 1299, badge: "Save 15%" },
    { name: "Dhaba Lunch Combo", desc: "Mandhi, curry, laban, dessert — the everyday one.", price: 199 },
  ],
  "Drinks & Desserts": [
    { name: "Fresh Sulaimani", desc: "Black tea, clove, cardamom — brewed the Gulf-Kerala way.", price: 39 },
    { name: "Fresh Juice (Seasonal)", desc: "Ask what's in season today.", price: 79 },
    { name: "Kunafa", desc: "Warm, cheese-pull, rosewater syrup.", price: 149, badge: "New" },
  ],
};

const TABS = Object.keys(MENU);

export default function MenuShowcase() {
  const [tab, setTab] = useState(TABS[0]);

  return (
    <section id="menu" className="menu">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">The Board</p>
          <h2><span className="sr-only">Menu — </span>Order like it's written on the chit.</h2>
          <p className="section-lede">
            Explore our Kerala-Arabian menu — Chicken Mandhi, Mutton Mandhi, Alfaham,
            Shawarma and grilled specialties, cooked to order. Prices are per plate
            unless noted.
          </p>
        </div>

        <div className="menu__tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={`menu__tab ${tab === t ? "is-active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="menu__grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {MENU[tab].map((item, i) => (
              <motion.article
                className="chit"
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
              >
                {item.badge && <span className="chit__badge">{item.badge}</span>}
                <div className="chit__row">
                  <h3 className="chit__name">{item.name}</h3>
                  <span className="chit__price">₹{item.price}</span>
                </div>
                <p className="chit__desc">{item.desc}</p>
                <button className="chit__add">+ Add to cart</button>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="menu__foot">
          <a href="#order" className="btn btn-outline">View Full Menu &amp; Order</a>
        </div>
      </div>
    </section>
  );
}
