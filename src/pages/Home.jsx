import ClotheCtg from "../components/ClotheCtg/ClotheCtg";
import LastRelease from "../components/LastRelease/LastRelease";
import LastRelease2 from "../components/LastRelease2/LastRelease2";
import MainSlider from "../components/MainSlider/MainSlider";
import PlaySide from "../components/PlaySide/PlaySide";

const Home = () => {
  return (
    <>
      <MainSlider />
      <ClotheCtg />
      <PlaySide/>
      <LastRelease />
      <LastRelease2/>
      
    </>
  );
};

export default Home;
