import style from "./LastRelease2.module.css";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import imgBack from "../../assets/images/شکل گل_مانند لیمویی پاستلی copy.png";
import imgFront1 from "../../assets/images/تی_شرت گوتیک رز و زنجیر.png";

const LastRelease2 = () => {
  return (
    <>
      <div className={style.LastRelease}>
        {/* <div className={style.topTitle}>
          <p>THE LATEST DROP</p>
        </div> */}
        <div className={style.showCase}>
          <Swiper
            className={style.mySwiper}
            slidesPerView={3.2}
            spaceBetween={30}
          >
            <SwiperSlide className={style.SwiperSlide}>
              <a href="" className={style.latestCard}>
                <div className={style.cardBody}>
                  <div className={style.cardImage}>
                    <img
                      className={style.cardBack}
                      src={imgBack}
                      alt="Flower"
                    />
                    <img className={style.imgFront} src={imgFront1} alt="" />
                  </div>
                  <div className={style.cardTitles}>
                    <p className={style.cardTopTitle}>T-Shirt</p>
                    <p className={style.cardPrice}>30$</p>
                  </div>
                </div>
              </a>
            </SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>
              <a href="" className={style.latestCard}>
                <div className={style.cardBody}>
                  <div className={style.cardImage}>
                    <img
                      className={style.cardBack}
                      src={imgBack}
                      alt="Flower"
                    />
                    <img className={style.imgFront} src={imgFront1} alt="" />
                  </div>
                  <div className={style.cardTitles}>
                    <p className={style.cardTopTitle}>T-Shirt</p>
                    <p className={style.cardPrice}>30$</p>
                  </div>
                </div>
              </a>
            </SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>
              <a href="" className={style.latestCard}>
                <div className={style.cardBody}>
                  <div className={style.cardImage}>
                    <img
                      className={style.cardBack}
                      src={imgBack}
                      alt="Flower"
                    />
                    <img className={style.imgFront} src={imgFront1} alt="" />
                  </div>
                  <div className={style.cardTitles}>
                    <p className={style.cardTopTitle}>T-Shirt</p>
                    <p className={style.cardPrice}>30$</p>
                  </div>
                </div>
              </a>
            </SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>
              <a href="" className={style.latestCard}>
                <div className={style.cardBody}>
                  <div className={style.cardImage}>
                    <img
                      className={style.cardBack}
                      src={imgBack}
                      alt="Flower"
                    />
                    <img className={style.imgFront} src={imgFront1} alt="" />
                  </div>
                  <div className={style.cardTitles}>
                    <p className={style.cardTopTitle}>T-Shirt</p>
                    <p className={style.cardPrice}>30$</p>
                  </div>
                </div>
              </a>
            </SwiperSlide>
            <SwiperSlide className={style.SwiperSlide}>
              <a href="" className={style.latestCard}>
                <div className={style.cardBody}>
                  <div className={style.cardImage}>
                    <img
                      className={style.cardBack}
                      src={imgBack}
                      alt="Flower"
                    />
                    <img className={style.imgFront} src={imgFront1} alt="" />
                  </div>
                  <div className={style.cardTitles}>
                    <p className={style.cardTopTitle}>T-Shirt</p>
                    <p className={style.cardPrice}>30$</p>
                  </div>
                </div>
              </a>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default LastRelease2;
