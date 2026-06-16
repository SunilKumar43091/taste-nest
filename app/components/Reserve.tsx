import styles from "./Reserve.module.scss";

export default function Reserve() {
  return (
    <section className={styles.reserve}>
      <div className={styles.container}>
        {/* LEFT TEXT */}
        <div className={styles.left}>
          <h2>RESERVE A TABLE</h2>
          <p>Discover our New Menu!</p>
        </div>

        {/* RIGHT FORM */}
        <form className={styles.form}>
          <input type="text" placeholder="No of Guest" />
          <input type="date" />
          <input type="time" />
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Phone No" />
          <button type="submit">Submit</button>
        </form>

      </div>
    </section>
  );
}