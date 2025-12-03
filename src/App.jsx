import { Route, Routes } from "react-router-dom";
import Outh from "./components/Outh/Outh";
import Login from "./pages/Outh/Login/Login";
import Register from "./pages/Outh/Register/Register";
import ForgotPassword from "./pages/Outh/ForgotPassword/ForgotPassword";
import VerifyCode from "./pages/Outh/VerifyCode/VerifyCode";
import UseLayaut from "./components/UseLayout/UseLayaut";
import Analytics from "./pages/UseLayaut/Analytics/Analytics";
import E_Commerce from "./pages/UseLayaut/E_Commerce/E_Commerce";
import Crypto from "./pages/UseLayaut/Crypto/Crypto";
import Account from "./pages/UseLayaut/Account/Account";
import CustomersList from "./pages/UseLayaut/Customers/CustomersList/CustomersList";
import CustomersDetails from "./pages/UseLayaut/Customers/CustomersDetails/CustomersDetails";
import CustomersEdits from "./pages/UseLayaut/Customers/CustomersEdit/CustomersEdits";

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route element={<Outh />}>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/resetpassword" element={<Register />} />
          <Route path="/verifycode" element={<VerifyCode />} />
        </Route>

        <Route element={<UseLayaut />}>
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/E_Commerce" element={<E_Commerce />} />
          <Route path="/Crypto" element={<Crypto />} />
          <Route path="/Account" element={<Account />} />
          <Route path="/Customers/list" element={<CustomersList />} />
          <Route path="/Customers/Details/:id" element={<CustomersDetails />} />
          <Route path="/Customers/Edit" element={<CustomersEdits />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
