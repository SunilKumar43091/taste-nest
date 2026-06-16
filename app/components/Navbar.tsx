"use client"; // 👈 required (Next.js App Router)

import { useState } from "react";
import styles from "./Navbar.module.scss";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <Image src="/TesteNest.svg" alt="TasteNest" width={140} height={40} />
        </div>

        {/* Menu */}
        <nav className={`${styles.nav} ${menuOpen ? styles.active : ""}`}>
          <Link href="#">Home</Link>
          <Link href="#">About Us</Link>
          <Link href="#">Shop</Link>
          <Link href="#">Blog</Link>
          <Link href="#">Pages</Link>
          <Link href="#">Contact</Link>
        </nav>

        {/* Right side */}
        <div className={styles.right}>
          <div className={styles.cart}>
            <Image src="/Symbol.png" alt="cart" width={20} height={20} />

            {/* Counter */}
            <span className={styles.count}>{count}</span>
          </div>

          <button className={styles.contactBtn}>Contact Us</button>

          {/* Toggle Button */}
          <div
            className={styles.menuIcon}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Image src="/menu.svg" alt="menu" width={30} height={40} />
          </div>
        </div>
      </div>
    </header>
  );
}
