import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Reservation() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", guests: 2, notes: "" });
  const [done, setDone] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) return;
    setDone(true);
  };

  return (
    <section id="reserve" className="reserve">
      <div className="wrap reserve__grid">
        <div className="reserve__copy">
          <p className="eyebrow">Table Booking</p>
          <h2><span className="sr-only">Reservations — </span>Save a spot on the bench.</h2>
          <p className="section-lede">
            Walk-ins are welcome, but Friday nights fill fast. Book ahead and
            we'll hold your table — bring the appetite.
          </p>
          <ul className="reserve__facts">
            <li>Open daily, 12pm – 11:30pm</li>
            <li>Large groups (10+): call ahead</li>
            <li>Confirmation by SMS within 10 minutes</li>
          </ul>
        </div>

        <div className="reserve__panel">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" required value={form.name} onChange={update("name")} placeholder="Your name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" required type="tel" value={form.phone} onChange={update("phone")} placeholder="+91 90000 00000" />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="date">Date</label>
                    <input id="date" required type="date" value={form.date} onChange={update("date")} />
                  </div>
                  <div className="field">
                    <label htmlFor="time">Time</label>
                    <input id="time" required type="time" value={form.time} onChange={update("time")} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="guests">Guests</label>
                  <select id="guests" value={form.guests} onChange={update("guests")}>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <option key={i} value={i + 1}>{i + 1} {i === 0 ? "guest" : "guests"}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="notes">Special requests (optional)</label>
                  <textarea id="notes" value={form.notes} onChange={update("notes")} rows={3} placeholder="Birthday, allergies, seating preference..." />
                </div>
                <button type="submit" className="btn btn-solid reserve__submit">Confirm Reservation</button>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                className="reserve__done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="reserve__done-mark">✓</span>
                <h3>Table's held, {form.name.split(" ")[0]}.</h3>
                <p>
                  {form.guests} guests on {form.date || "your chosen date"} at {form.time || "your chosen time"}.
                  We'll text {form.phone} to confirm.
                </p>
                <button className="btn btn-outline" onClick={() => setDone(false)}>Book another table</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
