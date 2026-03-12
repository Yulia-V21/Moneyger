import {ico_holiday, ico_renov, ico_xbox} from "../../shared/images/index";
const Goals = () => {

    return (
        <div>
            <div>
                <h4>$560</h4>
                <div>

                <img src={ico_holiday} alt="holidays" />
                <span>Holidays</span>
                </div>
            </div>
            <div>
                <h4>$560</h4>
                <div>

                <img src={ico_renov} alt="renovation" />
                <span>Renovation</span>
                </div>
            </div>
            <div>
                <h4>$560</h4>
                <div>

                <img src={ico_xbox} alt="xbox" />
                <span>Xbox</span>
                </div>
            </div>
        </div>
    )
}
export default Goals;