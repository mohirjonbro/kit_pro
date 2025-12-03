// import "./Register.css";

// import { Link } from "react-router-dom";
// import setting from "./../../../assets/Outh/Setting_icon.png";
// import logo from "./../../../assets/Outh/KIT_logo.png";
// import arr from "./../../../assets/Outh/arr.png";

// const Register = () => {
//   return (
//     <div className="Login">
//       <form className="login_form">
//         <div className="logo">
//           <img src={logo} alt="KIT pro logo" />
//           <h3>
//             Devias Kit <span className="logo_span">PRO</span>
//           </h3>
//         </div>
//         <Link to="/" className="dashboart">
//           <img src={arr} alt="arr_icon" className="dasboard_img" />
//           <p>Dashboard</p>
//         </Link>
//         <div className="dashboart"></div>

//         <h2 className="Logn_h2">Log in</h2>
//         <p className="Logn_bottom_p">
//           Don't have an account? <Link to="/">Log in</Link>
//         </p>
//         <input type="text" placeholder="Name" className="register_input" />
//         <p className="input_titl">Email is required</p>
//         <input type="email" placeholder="Email Address" className="register_input" />
//         <p className="input_titl">Email is required</p>
//         <input type="text" placeholder="Password" className="register_input" />
//         <p className="input_titl">Password is required</p>
//         <div className="checkBox Logn_bottom_p">
//           <input type="checkbox" className=' checkBox_input' />
//           <p>I have read the</p>
//           <a href="/">Terms and Conditions</a>
//         </div>
//         <button className="Register">Register</button>
//       </form>
//       <button className="setting">
//         <img src={setting} alt="setting_icon" />
//       </button>
//     </div>
//   );
// };

// export default Register;



import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { DATA } from "../../../mock/index";
import setting from "./../../../assets/Outh/Setting_icon.png";
import logo from "./../../../assets/Outh/KIT_logo.png";
import { FaArrowLeft } from "react-icons/fa";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checkbox, setCheckbox] = useState(false);

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [checkboxError, setCheckboxError] = useState(false);

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    let hasError = false;

    // Inputlarni tekshirish
    if (!name.trim()) {
      setNameError(true);
      hasError = true;
    } else {
      setNameError(false);
    }

    if (!email.trim()) {
      setEmailError(true);
      hasError = true;
    } else {
      setEmailError(false);
    }

    if (!password.trim()) {
      setPasswordError(true);
      hasError = true;
    } else {
      setPasswordError(false);
    }

    if (!checkbox) {
      setCheckboxError(true);
      hasError = true;
    } else {
      setCheckboxError(false);
    }

    if (hasError) return;

    // Yangi foydalanuvchi qo‘shish
    DATA.push({
      id: (DATA.length + 1).toString(),
      name,
      email,
      password,
    });

    console.log("Yangilangan DATA:", DATA);

    // "/ForgotPassword" sahifasiga yo‘naltirish
    navigate("/analytics");
  };

  return (
    <div className="Login">
      <form className="login_form" onSubmit={handleRegister}>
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

        <h2 className="Logn_h2">Register</h2>
        <p className="Logn_bottom_p">
          Already have an account? <Link to="/">Log in</Link>
        </p>

        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          className={`register_input ${nameError ? "error_input" : ""}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p className={`input_titl ${nameError ? "show" : ""}`}>
          Name is required
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          className={`register_input ${emailError ? "error_input" : ""}`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p className={`input_titl ${emailError ? "show" : ""}`}>
          Email is required
        </p>

        {/* Password */}
        <input
          type="text"
          placeholder="Password"
          className={`register_input ${passwordError ? "error_input" : ""}`}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className={`input_titl ${passwordError ? "show" : ""}`}>
          Password is required
        </p>

        {/* Checkbox */}
        <div className={`checkBox Logn_bottom_p ${checkboxError ? "checkbox_error" : ""}`}>
          <input
            type="checkbox"
            className="checkBox_input"
            checked={checkbox}
            onChange={(e) => setCheckbox(e.target.checked)}
          />
          <p>I have read the</p>
          <a href="/">Terms and Conditions</a>
        </div>

        <button className="Register">Register</button>
      </form>

      <button className="setting">
        <img src={setting} alt="setting_icon" />
      </button>
    </div>
  );
};

export default Register;