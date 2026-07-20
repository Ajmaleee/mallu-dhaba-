export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <span className="nav__mark-top">MALLU</span>
          <span className="nav__mark-bottom">DHABA</span>
          <p>Arabian mandhi, shawarma &amp; alfaham — dhaba-style.</p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href="#gallery">Gallery</a>
          <a href="#reserve">Reservations</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer__col">
          <h4>Order</h4>
          <a href="#order">Online Ordering</a>
          <a href="tel:+919000000000">Call to Order</a>
          <a href="https://wa.me/919000000000">WhatsApp</a>
        </div>

        <div className="footer__col">
          <h4>Policies</h4>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
          <a href="#refund">Refund Policy</a>
          <a href="#delivery">Delivery Policy</a>
        </div>

        <div className="footer__col">
          <h4>Pay With</h4>
          <p className="footer__pay">UPI · Google Pay · PhonePe · Paytm · Cards · Net Banking</p>
        </div>
      </div>

      <div className="wrap footer__bottom">
        <span>© {year} Mallu Dhaba. All rights reserved.</span>
        <span>FSSAI Certified · Hygiene Assured</span>
      </div>
    </footer>
  );
}
