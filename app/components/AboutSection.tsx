import styles from "./AboutSection.module.scss";
import Image from "next/image";
export default function AboutSection() {
  return (
    <section className={styles.about}>

      <div className={styles.container}>

        {/* LEFT TEXT */}
        <div className={styles.left}>
          <span className={styles.tag}>ABOUT THE FOOD RESTAURANT</span>

          <h2>
            New Ground with <br />
            Dishes to be <br />
            Enjoyed
          </h2>
        </div>

        {/* RIGHT TEXT */}
        <div className={styles.right}>
          <p>
            Nisl quam vestibulum ac quam nec odio elementum ligula. Orci varius
            natoque penatibus et magnis dis parturient montes nascetur ridiculus mus.
          </p>

          <div className={styles.author}>
            <Image src="/women.png" alt="user" width={50} height={50} />
            <div>
              <h4>Willimes James</h4>
              <span>Director and Chief Operations Officer</span>
            </div>
          </div>
        </div>

      </div>

      {/* CARDS */}
      <div className={styles.cards}>

        <div className={styles.card}>
          <Image src="/card.png" alt="restaurant" fill />
          <div className={styles.label}>Restaurant</div>
        </div>

        <div className={`${styles.card} ${styles.cardSp}`}>
          <Image src="/card2.png" alt="bar" fill />
          <div className={styles.label}>Coctail Bar</div>
        </div>

        <div className={styles.card}>
          <Image src="/card3.png" alt="dining" fill />
          <div className={styles.label}>Private Dining</div>
        </div>

      </div>

    </section>
  );
}