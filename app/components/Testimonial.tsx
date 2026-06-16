"use client";

import styles from "./Testimonial.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const data = [
  {
    text: "A good restaurant is like a vacation; it transports you, and it becomes a lot more than just about the food.",
    name: "Bartalee Hamint",
  },
  {
    text: "Amazing experience and great food quality!",
    name: "John Doe",
  },
  {
    text: "Loved the ambiance and service.",
    name: "Sarah Smith",
  },
];

export default function Testimonial() {
  return (
    <section className={styles.testimonial}>
      <div className={styles.container}>

        {/* LEFT */}
        <div className={styles.left}>
          <span className={styles.tag}>TESTIMONIALS & REVIEWS</span>
          <h2>Our Customer Feedbacks</h2>

          <div className={styles.slider}>
            <Swiper
              modules={[Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
            >
              {data.map((item, i) => (
                <SwiperSlide key={i}>
                  <div className={styles.card}>
                    <p>{item.text}</p>
                    <h4>{item.name}</h4>
                    <div className={styles.dot}></div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* RIGHT IMAGES */}
        <div className={styles.right}>
          <img src="/testi1.png" className={styles.img1} />
          <img src="/testi2.png" className={styles.img2} />
          <div className={styles.bg}></div>
        </div>

      </div>
    </section>
  );
}