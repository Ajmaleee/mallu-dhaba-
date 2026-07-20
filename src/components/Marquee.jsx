const ITEMS = [
  "Chicken Mandhi", "Mutton Mandhi", "Alfaham", "Shawarma Roll",
  "Arabian Mixed Grill", "Fresh Juices", "Family Combo", "Kunafa",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__dot">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
