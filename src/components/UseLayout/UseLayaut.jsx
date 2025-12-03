import "./UseLayaut.css";
import { Link, Outlet } from "react-router-dom";
import { RiHomeSmile2Line } from "react-icons/ri";
import { MdOutlineAnalytics } from "react-icons/md";
import { MdDetails } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { TbGraph } from "react-icons/tb";
import { CiBitcoin } from "react-icons/ci";
import { HiOutlineUsers } from "react-icons/hi";
import { MdArrowForwardIos } from "react-icons/md";
import { CgShoppingBag } from "react-icons/cg";
import { PiShoppingCartDuotone } from "react-icons/pi";
import { CiBookmarkCheck } from "react-icons/ci";
import { LuTruck } from "react-icons/lu";
import { GoMortarBoard } from "react-icons/go";
import { RiFileListLine } from "react-icons/ri";
import { PiShareNetworkDuotone } from "react-icons/pi";
import { PiNotebookBold } from "react-icons/pi";
import { MdOutlineDownloading } from "react-icons/md";
import { HiOutlineClipboardDocumentCheck } from "react-icons/hi2";
import { CgMail } from "react-icons/cg";
import { PiChatsBold } from "react-icons/pi";
import { CiCalendar } from "react-icons/ci";
import AsaidLogo from "../../assets/Analytics/Asaid_logo.png";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useEffect, useState } from "react";

import { CiSearch } from "react-icons/ci";
import { FiBell, FiUsers } from "react-icons/fi";
import analytics_cauntry_img from "../../assets/Analytics/analytics_cauntry_img.png";
import user_img from "../../assets/Analytics/user_img.png";

const UseLayaut = () => {
  const [click, setClick] = useState(false);
  const [openProducts, setOpenProducts] = useState(false);
  const [openCustomers, setOpenCustomers] = useState(false);

  return (
    <div className="UseLayaut">
      <div className={click ? "bar" : "asaid"}>
        <div className="UseLayaut_up_logo" onClick={() => setClick(!click)}>
          <div className="UseLayaut_up_logo_left">
            <img
              src={AsaidLogo}
              alt="logo"
              className="UseLayaut_up_logo_left_img"
            />
            <p className={click ? "barP" : "asaid_p UseLayaut_up_logo_left_p"}>
              <span className={click ? "barP" : "UseLayaut_up_logo_left_h4"}>
                Devias
              </span>
              Production
            </p>
          </div>
          <MdKeyboardArrowDown className={click ? "barP" : "UseLayaut_icon"} />
        </div>
        <Link className="UseLayaut_link">
          <RiHomeSmile2Line className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Overview</p>
        </Link>
        <Link to="/analytics" className="UseLayaut_link">
          <MdOutlineAnalytics className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Analytics</p>
        </Link>
        <Link to="/E_Commerce" className="UseLayaut_link">
          <TbGraph className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>E-Commerce</p>
        </Link>
        <Link to="/Crypto" className="UseLayaut_link">
          <CiBitcoin className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Crypto</p>
        </Link>
        <Link to="/Account" className="UseLayaut_link">
          <RiHomeSmile2Line className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Account</p>
        </Link>

        <p className={click ? "barP" : "asaid_p pading"}>Account</p>

        <div
          className="UseLayaut_link"
          onClick={() => setOpenCustomers(!openCustomers)}
        >
          <HiOutlineUsers
            className="UseLayaut_icon"
            style={{ color: openCustomers ? "white" : "" }}
          />
          <p
            className={click ? "barP" : "asaid_p"}
            style={{ color: openCustomers ? "white" : "" }}
          >
            Customers
            <MdArrowForwardIos
              style={{
                transform: openCustomers ? "rotate(90deg)" : "rotate(0deg)",
                transition: "0.3s",
              }}
            />
          </p>
          
        </div>
        {openCustomers && (
          <div className="submenu">
            <Link to="/Customers/list" className="submenu_link">
              <span className='submenu_link_dot'><RiFileListLine /></span> <p className={click ? "listB" : "list"}>List</p> 
            </Link>
            <Link to="/Customers/Details/1" className="submenu_link">
              <span className='submenu_link_dot'><MdDetails /></span> <p className={click ? "listB" : "list"}>Details</p> 
            </Link>
            <Link to="/Customers/Edit" className="submenu_link">
              <span className='submenu_link_dot'><FaRegEdit /></span><p className={click ? "listB" : "list"}>Edit</p> 
            </Link>
          </div>
        )}

        <div
          className="UseLayaut_link"
          onClick={() => setOpenProducts(!openProducts)}
        >
          <CgShoppingBag
            className="UseLayaut_icon"
            style={{ color: openProducts ? "white" : "" }}
          />
          <p
            className={click ? "barP" : "asaid_p"}
            style={{ color: openProducts ? "white" : "" }}
          >
            Products{" "}
            <MdArrowForwardIos
              style={{
                transform: openProducts ? "rotate(90deg)" : "rotate(0deg)",
                transition: "0.3s",
              }}
            />
          </p>
        </div>
        {openProducts && (
          <div className="submenu">
            <Link to="/products/list" className="submenu_link">
              <span className="submenu_link_dot">•</span>List
            </Link>
            <Link to="/products/add" className="submenu_link">
              <span className="submenu_link_dot">•</span>Create
            </Link>
          </div>
        )}
        <Link className="UseLayaut_link">
          <PiShoppingCartDuotone className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Orders <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <CiBookmarkCheck className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Invoices <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <LuTruck className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Logistics <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <GoMortarBoard className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Academy <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <RiFileListLine className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Job Listings <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <PiShareNetworkDuotone className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Social Media <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <PiNotebookBold className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>
            Blog <MdArrowForwardIos />
          </p>
        </Link>
        <Link className="UseLayaut_link">
          <MdOutlineDownloading className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>File Manager</p>
        </Link>
        <Link className="UseLayaut_link">
          <HiOutlineClipboardDocumentCheck className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Kanban</p>
        </Link>
        <Link className="UseLayaut_link">
          <CgMail className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Mail</p>
        </Link>
        <Link className="UseLayaut_link">
          <PiChatsBold className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Chat</p>
        </Link>
        <Link className="UseLayaut_link">
          <CiCalendar className="UseLayaut_icon" />
          <p className={click ? "barP" : "asaid_p"}>Calendar</p>
        </Link>

        <p className={click ? "barP" : "asaid_p pading"}>Pages</p>
      </div>
      <div className={click ? "mainBarContent" : "main-content"}>
        <div className="analytics_header">
          <div className="analytics_search">
            <CiSearch className="analytics_icon" />
          </div>
          <div className="analytics_header_right">
            <img src={analytics_cauntry_img} alt="analytics_cauntry_img" />
            <FiBell className="analytics_icon" />
            <FiUsers className="analytics_icon" />
            <img src={user_img} alt="analytics_user_img" />
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default UseLayaut;
