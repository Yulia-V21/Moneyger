import SimpleSlider from "../Slider/Slider";
import "./Cards.css";

const Cards = () => {
  return (
    <div className="cards">
      <h4 className="cards_title">Cards</h4>
      <div className="cards_info">
      <div className="slider-wrapper">
          <SimpleSlider />
        </div>
        <div>
          <div>
            <h3>$2850.75</h3>
            <span>Current balanse</span>
          </div>
          <div>
            <h3>$1500.50</h3>
            <span>Income</span>
          </div>
          <div>
            <h3>$350.60</h3>
            <span>Outcome</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cards;
