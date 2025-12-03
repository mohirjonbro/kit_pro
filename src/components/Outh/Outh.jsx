import "./Outh.css";
import { Outlet } from "react-router-dom";
import Samsung from "./../../assets/Outh/Samsung.png";
import Visma from "./../../assets/Outh/Visma.png";
import Bolt from "./../../assets/Outh/Bolt.png";
import AWS from "./../../assets/Outh/AWS.png";
import accenture from "./../../assets/Outh/accenture.png";
import ATT from "./../../assets/Outh/ATT.png";

const Outh = () => {
  return (
    <div className="Outh">
      <div className="left">
        <h1 className="left_h1">Welcome to Devias Kit PRO</h1>
        <p className="left_p">
          A professional kit that comes with ready-to-use MUI components
          developed with one common goal in mind, help you build faster &
          beautiful applications.
        </p>
        <b className="left_b">Join 6,000+ forward-thinking companies:</b>
        <div className="logoies">
          <img src={Samsung} alt="Samsung logo" />
          <img src={Visma} alt="Visma logo" />
          <img src={Bolt} alt="Bolt logo" />
          <img src={AWS} alt="AWS logo" />
          <img src={accenture} alt="accenture logo" />
          <img src={ATT} alt="ATT logo" />
        </div>
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default Outh;
