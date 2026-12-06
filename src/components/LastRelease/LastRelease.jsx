import style from "./LastRelease.module.css";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import imgBack from "../../assets/images/شکل گل_مانند لیمویی پاستلی copy.png";
import imgFront1 from "../../assets/images/تی_شرت گوتیک رز و زنجیر.png";
import { Pagination } from "swiper/modules";

const LastRelease = () => {
  return (
    <>
      <div className={style.LastRelease}>
        <div className={style.topTitle}>
          <p>THE LATEST DROP</p>
        </div>
        <div className={style.showCase}>
          <Swiper
            slidesPerView={3.2}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              360:{
                slidesPerView: 1,
                spaceBetween: 20,
              },
              750:{
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1000: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1930: {
                slidesPerView: 4,
                spaceBetween: 40,
              },
              2575: {
                slidesPerView: 5,
                spaceBetween: 50,
              },
            }}
            className={style.mySwiper}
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

export default LastRelease;
