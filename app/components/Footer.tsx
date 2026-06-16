import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Left Card */}
        <div className={styles.card}>
          <h2 className={styles.logo}>TasteNest</h2>
          <p>Tuesday – Saturday: 12:00pm – 23:00pm</p>
          <p className={styles.closed}>Closed on Sunday</p>
          <p className={styles.rating}>5 star rated on TripAdvisor</p>
        </div>

        {/* About */}
        <div className={styles.column}>
          <h3>About</h3>
          <ul>
            <li>Fredoka One</li>
            <li>Special Dish</li>
            <li>Reservation</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Menu */}
        <div className={styles.column}>
          <h3>Menu</h3>
          <ul>
            <li>Steaks</li>
            <li>Burgers</li>
            <li>Cocktails</li>
            <li>Bar B Q</li>
            <li>Desserts</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className={styles.column}>
          <h3>Newsletter</h3>
          <p>Get recent news and updates.</p>
          <input type="email" placeholder="Email Address" />
          <button>Subscribe</button>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <p>© 2025 TasteNest | All rights reserved</p>
        <div className={styles.socials}>
          <span>Facebook</span>
          <span>Instagram</span>
        </div>
      </div>
    </footer>
  );
}