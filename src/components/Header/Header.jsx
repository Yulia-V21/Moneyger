import {person, person_bell, person_mail} from "../../shared/images";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header_context">
        <ul className="header_list">
          <li>
            <img src={person_bell} alt="#" />
          </li>
          <li>
            <img src={person_mail} alt="#" />
          </li>
        </ul>
        <div className="header_person">
          <img className="header_person_img" src={person} alt="#" />
          <div className="header_person_info">
            <h4>Andrew</h4>
            <span>Admin account</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
