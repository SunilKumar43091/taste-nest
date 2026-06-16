"use client";

import { useState, useEffect } from "react";
import styles from "./Navbar.module.scss";
import Image from "next/image";

export default function Hero() {
      const [open, setOpen] = useState(false);

  const slides = [
    { img: "/banner.png" },
    { img: "/banner2.png" },
    { img: "/banner3.png" },
  ];

  const [current, setCurrent] = useState(0);

  // 🔥 Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.bgWrapper}>
        {slides.map((slide, index) => (
          <Image
            key={index}
            src={slide.img}
            alt="banner"
            fill
            priority
            className={`${styles.bg} ${current === index ? styles.active : ""}`}
          />
        ))}
      </div>

      <div className={styles.overlay}></div>

      <div className={styles.bannerContainer}>
        {/* LEFT */}
        <div className={styles.content}>
          <h1>
            The Perfect Space to <br />
            Enjoy Fantastic Food
          </h1>

          <p>
            Festive dining at Farthings where we are strong believers in using
            the very best produce
          </p>

          <div className={styles.actions}>
            <button className={styles.menuBtn}>See Our Menus</button>

            <div className={styles.video}>
                   <span className={styles.play} onClick={() => setOpen(true)}>
          ▶
        </span>
              <span>VIDEO</span>
            </div>
          </div>

          {/* 🔥 DOTS */}
          <div className={styles.dots}>
            {slides.map((_, index) => (
              <span
                key={index}
                className={current === index ? styles.active : ""}
                onClick={() => setCurrent(index)}
              ></span>
            ))}
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className={styles.card}>
          <span className={styles.badge}>Weekly Special</span>

          <div className={styles.cardContent}>
            <div>   
              <h3><span style={{color:'#F3274C'}}>$</span>90.85</h3>
              <p>Sicilian Pizza</p>
              <div className={styles.stars}>★★★★★</div>
            </div>

            <Image
              src="/star-box-150x150.png.png"
              alt="pizza"
              width={130}
              height={130}
            />
          </div>
        </div>
      </div>

        {open && (
        <div className={styles.modal}>
          
          {/* Overlay click close */}
          <div className={styles.overlay} onClick={() => setOpen(false)}></div>

          {/* Video Box */}
          <div className={styles.videoBox}>
            <span
              className={styles.close}
              onClick={() => setOpen(false)}
            >
              ✖
            </span>

            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="video"
              allowFullScreen
            ></iframe>
          </div>

        </div>
      )}
    </section>
  );
}
