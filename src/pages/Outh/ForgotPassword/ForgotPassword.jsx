// import "./ForgotPassword.css";
// import setting from "./../../../assets/Outh/Setting_icon.png";
// import logo from "./../../../assets/Outh/KIT_logo.png";
// import arr from "./../../../assets/Outh/arr.png";

// const ForgotPassword = () => {
//   return (
//     <div className="Login">
//       <form className="login_form">
//         <div className="logo">
//           <img src={logo} alt="KIT pro logo" />
//           <h3>
//             Devias Kit <span className="logo_span">PRO</span>
//           </h3>
//         </div>
//         <div className="dashboart">
//           <img src={arr} alt="arr_icon" className="dasboard_img" />
//           <p>Dashboard</p>
//         </div>

//         <h2 className="Logn_h2 forgot">Forgot password</h2>
//         <input type="text" placeholder="Password" className="login_input" />
//         <p className="password_titl">Password is required</p>
//         <button className="Continue">Send reset link</button>
//       </form>
//       <button className="setting">
//         <img src={setting} alt="setting_icon" />
//       </button>
//     </div>
//   );
// };

// export default ForgotPassword;

import "./ForgotPassword.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { DATA } from "../../../mock/index";
import setting from "./../../../assets/Outh/Setting_icon.png";
import logo from "./../../../assets/Outh/KIT_logo.png";
import { FaArrowLeft } from "react-icons/fa";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();

    // Email bo'shmi?
    if (!email.trim()) {
      setError(true);
      return;
    }

    // Email mock ichida bormi?
    const userExists = DATA.some((item) => item.email === email);

    if (userExists) {
      setError(false);
      navigate("/resetpassword"); // Email topildi, keyingi sahifaga o'tish
    } else {
      setError(true); // Email topilmadi
    }
  };

  return (
    <div className="Login">
      <form className="login_form" onSubmit={handleReset}>
        <div className="logo">
          <img src={logo} alt="KIT pro logo" />
          <h3>
            Devias Kit <span className="logo_span">PRO</span>
          </h3>
        </div>
        <Link to="/" className="dashboart">
          <FaArrowLeft className="dasboard_img" />
          <p>Dashboard</p>
        </Link>

        <h2 className="Logn_h2 forgot">Forgot password</h2>

        {/* Email input */}
        <input
          type="email"
          placeholder="Email Address"
          className={`login_input ${error ? "error_email_input" : ""}`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p className={`password_titl ${error ? "show_err" : ""}`}>
          Email is required or not found
        </p>

        <button className="Continue">Send reset link</button>
      </form>
      <button className="setting">
        <img src={setting} alt="setting_icon" />
      </button>
    </div>
  );
};

export default ForgotPassword;
