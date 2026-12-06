import style from "./PlaySide.module.css";

import imgMain from "../../assets/images/ClotheRackWhite.png";
const PlaySide = () => {
  return (
    <>
      <div className={style.PlaySide}>
        <div className={style.leftSide}>
          <div className={style.titles}>
            <p className={style.topOne}>IRAN / TABRIZ</p>
            <p className={style.mainOne}>
              CHOOSE <br /> YOUR STYLE
            </p>
            <p className={style.descriptionOne}>
              Hand-finished silver, leather and eyewear, made in Hollywood.
            </p>

            <div className={style.buttonOnes}>
              <a className={style.ShopBtn} href="#">
                SHOP THE COLLECTION
              </a>
              <a className={style.FindBtn} href="#">
                {" "}
                - FIND A STORE -{" "}
              </a>
            </div>
          </div>
        </div>
        <div className={style.rightSide}>
          <img src={imgMain} alt="" />
        </div>
      </div>
    </>
  );
};

export default PlaySide;
