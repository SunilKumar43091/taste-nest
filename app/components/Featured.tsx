"use client";

import styles from "./Featured.module.scss";
import Image from "next/image";
// 👇 Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const dishes = [
  {
    title: "Crispy Fried Chicken",
    oldPrice: "$14.85",
    price: "$10.85",
    img: "/sale1.png",
  },
  {
    title: "Shroom Bacon Burger",
    oldPrice: "$21.75",
    price: "$11.76",
    img: "/sale2.png",
  },
  {
    title: "Delicious Black Coffee",
    oldPrice: "$21.76",
    price: "$11.76",
    img: "/sale3.png",
  },
  {
    title: "Crispy Fried Chicken",
    oldPrice: "$14.85",
    price: "$10.85",
    img: "/sale1.png",
  },
  {
    title: "Shroom Bacon Burger",
    oldPrice: "$21.75",
    price: "$11.76",
    img: "/sale2.png",
  },
  {
    title: "Delicious Black Coffee",
    oldPrice: "$21.76",
    price: "$11.76",
    img: "/sale3.png",
  },
];

export default function Featured() {
  return (
    <section className={styles.featured}>
      <h2 className={styles.heading}>
        Featured Dishes
        <span></span>
      </h2>

      {/* 🔥 SLIDER */}
      <Swiper
        modules={[Pagination]}
        spaceBetween={20}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {dishes.map((item, i) => (
          <SwiperSlide key={i}>
            <div className={styles.card}>
              <span className={styles.sale}>SALE</span>

              <div className={styles.imageWrap}>
                <Image src={item.img} alt={item.title} fill />
              </div>

              <h3>{item.title}</h3>

              <div className={styles.price}>
                <span className={styles.old}>{item.oldPrice}</span>
                <span className={styles.new}>{item.price}</span>
              </div>

              <button className={styles.cart}>🛍</button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}