import { ico_stat_1, ico_stat_2, ico_stat_3 } from "../../shared/images/index";
import "./Statistics.css";
const Statistics = () => {
  return (
    <div className="statistics">
      <h3 className="statistics_title">Outcome Statistics</h3>
      <div className="statistics_block">
        <img className="statistics_img" src={ico_stat_1} alt="#" />
        <div className="statistics_progress">
        <progress id="file" max="100" value="70">
          70%
        </progress>
        <label for="file">Shopping:</label>
        </div>
      </div>
      <div className="statistics_block">
        <img className="statistics_img" src={ico_stat_2} alt="#" />
        <div className="statistics_progress">


        <progress id="file" max="100" value="70">
          70%
        </progress>
        <label for="file">Electronics:</label>
        </div>
      </div>
      <div className="statistics_block">
        <img className="statistics_img" src={ico_stat_3} alt="#" />
        <div className="statistics_progress">

        <progress id="file" max="100" value="70">
          70%
        </progress>
        <label for="file">Travels:</label>
        </div>
      </div>
    </div>
  );
};
export default Statistics;
