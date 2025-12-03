// import "./ResetPassword.css";
// import { Link } from "react-router-dom";
// import setting from "./../../../assets/Outh/Setting_icon.png";
// import logo from "./../../../assets/Outh/KIT_logo.png";
// import arr from "./../../../assets/Outh/arr.png";

// const ResetPassword = () => {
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

//         <h2 className="Logn_h2 forgot">Reset password</h2>
//         <input type="password" placeholder="Password" className="login_input" />
//         <p className="input_titl">Password is required or incorrect</p>

//         <input type="password" placeholder="Password (Confirm)" className="login_input" />
//         <p className="input_titl">Password is required or incorrect</p>

//         <button className="Continue">Reset</button>
//       </form>
//       <button className="setting">
//         <img src={setting} alt="setting_icon" />
//       </button>
//     </div>
//   );
// };

// export default ResetPassword;

import "./ResetPassword.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DATA } from "../../../mock/index";
import setting from "./../../../assets/Outh/Setting_icon.png";
import logo from "./../../../assets/Outh/KIT_logo.png";
import { FaArrowLeft } from "react-icons/fa";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();

    let hasError = false;

    // 1. Bo'sh maydonlarni tekshirish
    if (!password.trim()) {
      setPasswordError(true);
      hasError = true;
    } else {
      setPasswordError(false);
    }

    if (!confirmPassword.trim()) {
      setConfirmError(true);
      hasError = true;
    } else {
      setConfirmError(false);
    }

    if (hasError) return;

    // 2. Parollar mos keladimi?
    if (password !== confirmPassword) {
      setConfirmError(true);
      return;
    }

    // 3. Parolni mockdagi foydalanuvchiga o'zgartirish
    // (demo maqsadida mockdagi birinchi userning parolini yangilaymiz)
    DATA[0].password = password;

    // 4. SPA orqali "/" sahifasiga o'tish
    navigate("/verifycode");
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

        <div className="dashboart">
          <FaArrowLeft className="dasboard_img" />
          <p>Dashboard</p>
        </div>

        <h2 className="Logn_h2 forgot">Reset password</h2>

        {/* Yangi parol */}
        <input
          type="password"
          placeholder="Password"
          className={`login_input ${passwordError ? "error_old_password" : ""}`}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p
          className={`input_titl ${
            passwordError ? "show_new_password_err" : ""
          }`}
        >
          Password is required
        </p>

        {/* Parol tasdiqlash */}
        <input
          type="password"
          placeholder="Password (Confirm)"
          className={`login_input ${confirmError ? "error_old_password" : ""}`}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <p
          className={`input_titl ${
            confirmError ? "show_new_password_err" : ""
          }`}
        >
          Passwords do not match
        </p>

        <button className="Continue">Reset</button>
      </form>
      <button className="setting">
        <img src={setting} alt="setting_icon" />
      </button>
    </div>
  );
};

export default ResetPassword;
