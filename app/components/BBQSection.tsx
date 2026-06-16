import styles from "./BBQSection.module.scss";
import Image from "next/image";

const menu = [
  {
    title: "Sake BBQ sauce",
    desc: "radish, black sesame seeds, coriander",
    price: "$9.00",
  },
  {
    title: "BBQ baby back ribs",
    desc: "sticky Asian glaze, charred lime, chili cashews",
    price: "$16.00",
  },
  {
    title: "Half smoked chicken",
    desc: "miso butter glaze, charred lime wedge, sake bbq",
    price: "$34.00",
  },
  {
    title: "Dusted chicken wings",
    desc: "tossed in Korean hot sauce, pickled radish",
    price: "$40.00",
  },
];

export default function BBQSection() {
  return (

    <>
    <div className={styles.container}>
   <div className={styles.wrapper}>
      {/* LEFT IMAGE */}
      <div className={styles.imageBox}>
        <Image
          src="/chicken.png"
          alt="bbq"
          fill
          className={styles.image}
        />
      </div>
      {/* RIGHT CONTENT */}
      <div className={styles.content}>
        <h2>BBQ</h2>
        {menu.map((item, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.info}>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>

            <span className={styles.price}>{item.price}</span>
          </div>
        ))}
      </div>

    </div>
    </div>
    </>
 
  );
}