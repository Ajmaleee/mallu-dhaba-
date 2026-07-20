import { useState } from "react";
import { motion } from "framer-motion";

const FAQS = [
  { q: "What is Chicken Mandhi?", a: "Chicken Mandhi is a Yemeni-Gulf dish of chicken slow-smoked over saffron rice in a pit, traditionally served with a spiced tomato sauce and yoghurt." },
  { q: "What is Alfaham?", a: "Alfaham is charcoal-grilled chicken marinated in a Gulf-style spice blend, cooked over open flame for a smoky char." },
  { q: "Do you offer takeaway?", a: "Yes, all menu items including Mandhi, Alfaham and Shawarma are available for takeaway at every branch." },
  { q: "Is home delivery available?", a: "Yes, we deliver within a set radius of each branch. Order through our online ordering page or call the branch directly." },
  { q: "What are your opening hours?", a: "Mallu Dhaba is open daily from 12:00pm to 11:30pm across all branches." },
  { q: "Do you accept reservations?", a: "Yes, you can reserve a table online through our reservation form or by calling the branch directly." },
  { q: "Is the food halal?", a: "Yes, all meat served at Mallu Dhaba is halal." },
  { q: "Do you have vegetarian options?", a: "Our menu is primarily non-vegetarian, focused on Mandhi, Alfaham and Shawarma. Please call ahead to ask about vegetarian sides available on the day." },
  { q: "How spicy is the food?", a: "Mandhi and Alfaham are mildly spiced in the Gulf style. Kerala-style curries served alongside can be spicier — ask your server to adjust." },
  { q: "Do you cater for large groups or events?", a: "Yes, for groups of 10 or more we recommend calling ahead so we can prepare the table and kitchen in advance." },
  { q: "What payment methods do you accept?", a: "We accept UPI, Google Pay, PhonePe, Paytm, debit and credit cards, and net banking." },
];

function FaqRow({ item, index }) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${index}`;

  return (
    <motion.div
      className="faq-row"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
    >
      <h3>
        <button
          className="faq-row__trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{item.q}</span>
          <span className="faq-row__icon" aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </h3>
      <div id={panelId} className="faq-row__panel" role="region" hidden={!open}>
        <p>{item.a}</p>
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Good to Know</p>
          <h2 id="faq-heading"><span className="sr-only">FAQ — </span>Questions from the table.</h2>
          <p className="section-lede">
            Everything people usually ask before their first visit to Mallu Dhaba.
          </p>
        </div>

        <div className="faq__list">
          {FAQS.map((item, i) => (
            <FaqRow item={item} index={i} key={item.q} />
          ))}
        </div>
      </div>
    </section>
  );
}
