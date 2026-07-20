import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const platterScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const platterY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const platterRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow" />
        <div className="hero__grain" />
      </div>

      {/* signature element: the rotating copper mandhi platter */}
      <motion.div
        className="platter-stage"
        style={{ scale: platterScale, y: platterY, rotate: platterRotate }}
        aria-hidden="true"
      >
        <motion.div
          className="platter"
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        >
          <div className="platter__ring platter__ring--rim" />
          <div className="platter__ring platter__ring--rice" />
          <div className="platter__pile">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="platter__piece"
                style={{
                  "--i": i,
                  transform: `rotate(${i * 36}deg) translate(78px) rotate(-${i * 36}deg)`,
                }}
              />
            ))}
          </div>
          <div className="platter__center" />
        </motion.div>

        {/* steam */}
        <div className="steam">
          <span className="steam__wisp s1" />
          <span className="steam__wisp s2" />
          <span className="steam__wisp s3" />
        </div>
      </motion.div>

      <motion.div className="wrap hero__content" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Est. Kerala kitchen · Arabian fire
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="sr-only">Mallu Dhaba — </span>
          Mandhi off the flame,
          <br />
          served like a dhaba.
        </motion.h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          Slow-smoked mandhi, spit-turned shawarma and charcoal alfaham —
          Gulf recipes, cooked loud, served on steel, no white tablecloth required.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a href="#order" className="btn btn-solid">Order Now</a>
          <a href="#reserve" className="btn btn-outline">Reserve a Table</a>
          <a href="#menu" className="btn btn-ghost">Explore Menu ↓</a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="hero__scroll-line" />
        scroll
      </motion.div>
    </section>
  );
}
