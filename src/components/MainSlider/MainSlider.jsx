import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import style from "./MainSlider.module.css";

const MainSlider = () => {
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };

  return (
    <>
      <div className={style.mainSide}>
        <div className={style.mainSlider}>
          <Swiper
          dir="rtl"
            spaceBetween={30}
            centeredSlides={true}
            slidesPerView={1.1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            // navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            onAutoplayTimeLeft={onAutoplayTimeLeft}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide className={style.SwiperSlide}>اسلاید 1</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 2</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 3</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 4</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 5</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 6</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 7</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 8</SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>اسلاید 9</SwiperSlide>
            
            <div className={style.AutoplayProgress} slot="container-end">
              <svg viewBox="0 0 48 48" ref={progressCircle}>
                <circle cx="24" cy="24" r="20"></circle>
              </svg>
              <span ref={progressContent}></span>
            </div>
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default MainSlider;
