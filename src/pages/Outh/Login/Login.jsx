// import "./Login.css";
// import { Link } from "react-router-dom";
// import setting from "./../../../assets/Outh/Setting_icon.png";
// import logo from "./../../../assets/Outh/KIT_logo.png";
// import arr from "./../../../assets/Outh/arr.png";

// const Login = () => {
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

//         <h2 className="Logn_h2">Log in</h2>
//         <p className="Logn_bottom_p">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//         <input type="text" placeholder="Name" className="login_input" />
//         <p className="email_titl">Email is required</p>
//         <input type="text" placeholder="Password" className="login_input" />
//         <p className="password_titl">Password is required</p>
//         <button className='Continue'>Continue</button>
//         <Link className='forgot_password' to="/forgot_password">Forgot password?</Link>
//       </form>
//       <button className='setting'>
//         <img src={setting} alt="setting_icon" />
//       </button>
//     </div>
//   );
// };

// export default Login;


import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { DATA } from "../../../mock/index"; // mock ma'lumotlar
import setting from "./../../../assets/Outh/Setting_icon.png";
import logo from "./../../../assets/Outh/KIT_logo.png";
import { FaArrowLeft } from "react-icons/fa";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    let hasError = false;

    // Bo'sh maydonlarni tekshirish
    if (!name.trim()) {
      setNameError(true);
      hasError = true;
    } else {
      setNameError(false);
    }

    if (!password.trim()) {
      setPasswordError(true);
      hasError = true;
    } else {
      setPasswordError(false);
    }

    if (hasError) return;

    // Mockdagi foydalanuvchini tekshirish
    const user = DATA.find(
      (item) => item.name === name && item.password === password
    );

    if (user) {
      navigate("/analytics"); // Muvaffaqiyatli login
    } else {
      // Xato bo‘lsa border va title ko‘rinadi
      setNameError(true);
      setPasswordError(true);
    }
  };

  return (
    <div className="Login">
      <form className="login_form" onSubmit={handleLogin}>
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

        <h2 className="Logn_h2">Log in</h2>
        <p className="Logn_bottom_p">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          className={`login_input ${nameError ? "error_input" : ""}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p className={`email_titl ${nameError ? "show" : ""}`}>
          Name is required or incorrect
        </p>

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className={`login_input ${passwordError ? "error_input" : ""}`}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className={`password_titl ${passwordError ? "show" : ""}`}>
          Password is required or incorrect
        </p>

        <button className="Continue">Continue</button>
        <Link className="forgot_password" to="/forgotpassword">
          Forgot password?
        </Link>
      </form>

      <button className="setting">
        <img src={setting} alt="setting_icon" />
      </button>
    </div>
  );
};

export default Login;