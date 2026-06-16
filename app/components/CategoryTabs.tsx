"use client";
import styles from "./CategoryTabs.module.scss";
import { useState } from "react";

const categories = [
  { name: "Dessert", icon: "🍩" },
  { name: "Steak", icon: "🥩" },
  { name: "Coffee", icon: "☕" },
  { name: "Burger", icon: "🍔" },
];

export default function CategoryTabs() {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.wrapper}>
      {categories.map((cat, index) => (
        <div
          key={index}
          className={`${styles.card} ${
            active === index ? styles.active : ""
          }`}
          onClick={() => setActive(index)}
        >
          <div className={styles.icon}>{cat.icon}</div>
          <p>{cat.name}</p>
        </div>
      ))}
    </div>
  );
}