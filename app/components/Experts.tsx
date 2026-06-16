import styles from "./Experts.module.scss";

const experts = [
  {
    id: 1,
    name: "Thomas Walim",
    role: "Dessert specialist",
    image: "/11.png",
  },
  {
    id: 2,
    name: "James Jhonson",
    role: "Chef Master",
    image: "/14.png",
  },
  {
    id: 3,
    name: "Room Minal",
    role: "Dessert specialist",
    image: "/10.png",
  },
];

export default function Experts() {
  return (
    <section className={styles.experts}>
      <h2 className={styles.title}>Meet Our Experts</h2>

      <div className={styles.grid}>
        {experts.map((expert) => (
          <div key={expert.id} className={styles.card}>
            <img
              src={expert.image}
              alt={expert.name}
              className={styles.image}
            />

            {/* <div className={styles.content}>
              <span className={styles.role}>{expert.role}</span>
              <h3 className={styles.name}>{expert.name}</h3>

              <div className={styles.dots}>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className={styles.signature}>
                <img src="/name-chef.png.png" alt="" />
              </div>
            </div> */}
          </div>
        ))}
      </div>
    </section>
  );
}