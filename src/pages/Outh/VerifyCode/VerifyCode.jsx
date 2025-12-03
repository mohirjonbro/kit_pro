import "./VerifyCode.css";
import { useNavigate } from "react-router-dom";
import setting from "./../../../assets/Outh/Setting_icon.png";
import logo from "./../../../assets/Outh/KIT_logo.png";
import { FaArrowLeft } from "react-icons/fa";

const VerifyCode = () => {
  const navigate = useNavigate();

  const goToOverview = () => {
    console.log("Navigating to /Overview");
    navigate("/Overview");
  };

  return (
    <div className="Login">
      <form className="login_form">
        <div className="logo">
          <img src={logo} alt="KIT pro logo" />
          <h3>
            Devias Kit <span className="logo_span">PRO</span>
          </h3>
        </div>
        <div className="dashboart">
          <FaArrowLeft className="dasboard_img" />
          <p>Dashboard</p>
        </div>

        <h2 className="Logn_h2">Verify code</h2>
        <p className="Logn_bottom_p">Code</p>
        <div className="Number_cod">
          <input type="text" className="Number_input" />
          <input type="text" className="Number_input" />
          <input type="text" className="Number_input" />
          <input type="text" className="Number_input" />
          <input type="text" className="Number_input" />
          <input type="text" className="Number_input" />
        </div>
        <button type="button" className="Continue" onClick={goToOverview}>
          Verify
        </button>
      </form>

      <button type="button" onClick={goToOverview} className="setting">
        <img src={setting} alt="setting_icon" />
      </button>
    </div>
  );
};

export default VerifyCode;
