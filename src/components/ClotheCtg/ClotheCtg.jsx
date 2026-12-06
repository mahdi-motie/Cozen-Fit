import "./ClotheCtg.css";
import "motion-components/motion-ticker";
import "motion-components";
const ClotheCtg = () => {
  return (
    <>
      <div className="mainTitle" gap="418">
        <motion-ticker className="ticker">
          <span>BlackFriday -</span>
          <span>  30% OFF -</span>
          <span>50% OFF -</span>
        </motion-ticker>
      </div>
    </>
  );
};

export default ClotheCtg;
