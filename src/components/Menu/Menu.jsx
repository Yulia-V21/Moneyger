import {logo, ico_1, ico_2, ico_3, ico_4, ico_5} from "../../shared/images";
import "./Menu.css";
const Menu = () => {
  return (
    <div>
      <div>
        <img className="logo" src={logo} alt="logo" />
      </div>
      <ul className="menu_list">
        <li>
          <img src={ico_1} alt="overview" />
          Overview
        </li>
        <li>
          <img src={ico_2} alt="transactions" />
          Transactions
        </li>
        <li>
          <img src={ico_3} alt="cards" />
          Cards
        </li>
        <li>
          <img src={ico_4} alt="goals" />
          Goals
        </li>
        <li>
          <img src={ico_5} alt="settings" />
          Settings
        </li>
      </ul>
    </div>
  );
};
export default Menu;
