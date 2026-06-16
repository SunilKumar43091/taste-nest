import styles from "./MenuSection.module.scss";
import Image from "next/image";

const menuData = [
  {
    title: "Steaks & BBQ",
    desc: "canonical classics to obscure tiki drinks",
    price: "$120",
    img: "/image-card.png",
  },
  {
    title: "Cocktails",
    desc: "canonical classics to obscure tiki drinks",
    price: "$120",
    img: "/image-card1.png",
  },
];

export default function MenuSection() {
  return (
    <section className={styles.menu}>
      <h2 className={styles.heading}>
        Discover Menu
        <span></span>
      </h2>

      <div className={styles.grid}>
        {menuData.map((item, i) => (
          <div key={i} className={styles.card}>
            <Image src={item.img} alt={item.title} fill />

            <div className={styles.overlay}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

            <div className={styles.price}>
              {item.price}
              <span>person</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}