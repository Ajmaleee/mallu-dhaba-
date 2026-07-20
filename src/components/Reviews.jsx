import { motion } from "framer-motion";

const REVIEWS = [
  { name: "Ashiq R.", location: "Kozhikode", rating: 5, text: "The mandhi tastes exactly like what I had in Dammam. Rice was perfect, meat fell off the bone." },
  { name: "Fathima N.", location: "Kochi", rating: 5, text: "Alfaham here is the real deal — smoky, not burnt. Ordered the full combo for the family, gone in ten minutes." },
  { name: "Vishnu P.", location: "Malappuram", rating: 5, text: "Steel plates, plastic chairs, five-star food. Exactly the vibe I wanted with none of the fuss." },
  { name: "Hana S.", location: "Kannur", rating: 4, text: "Shawarma roll is stacked. Wish the sulaimani was hotter but honestly can't complain." },
];

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="wrap">
        <div className="section-head section-head--center">
          <p className="eyebrow">Trusted by Thousands</p>
          <h2><span className="sr-only">Reviews — </span>What the table's saying.</h2>
        </div>

        <div className="reviews__grid">
          {REVIEWS.map((r, i) => (
            <motion.figure
              className="review-card"
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="review-card__stars" aria-label={`${r.rating} out of 5 stars`}>
                {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
              </div>
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>{r.location}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="trust-strip">
          <span>FSSAI Certified</span>
          <span>4.7★ Google Rating</span>
          <span>Fresh Ingredients Guarantee</span>
          <span>30-Min Delivery Promise</span>
        </div>
      </div>
    </section>
  );
}
