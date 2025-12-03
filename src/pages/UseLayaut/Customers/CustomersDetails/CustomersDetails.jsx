import { useNavigate } from "react-router-dom";
import "./CustomersDetails.css";
import { IoArrowBackOutline } from "react-icons/io5";
import { useParams } from "react-router-dom"; // 🔥 shu qator yetishmayapti
import { TbPencil } from "react-icons/tb";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";

import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

// img
import U1 from "../../../../assets/Customers/CustomersList/U1.png";
import U2 from "../../../../assets/Customers/CustomersList/U2.png";
import U3 from "../../../../assets/Customers/CustomersList/U3.png";
import U4 from "../../../../assets/Customers/CustomersList/U4.png";
import U5 from "../../../../assets/Customers/CustomersList/U5.png";

const rows = [
  {
    name: "Carson Darrin",
    email: "carson.darrin@devias.io",
    img: U1,
    location: "Cleveland, Ohio, USA",
    orders: 3,
    spent: 300,
  },
  {
    name: "Carson Darrin",
    email: "carson.darrin@devias.io",
    img: U2,
    location: "Atlanta, Georgia, USA",
    orders: 0,
    spent: 0,
  },
  {
    name: "Carson Darrin",
    email: "carson.darrin@devias.io",
    img: U3,
    location: "North Canton, Ohio, USA",
    orders: 6,
    spent: 5600,
  },
  {
    name: "Carson Darrin",
    email: "carson.darrin@devias.io",
    img: U4,
    location: "Madrid, Madrid, Spain",
    orders: 1,
    spent: 500,
  },
  {
    name: "Carson Darrin",
    email: "carson.darrin@devias.io",
    img: U5,
    location: "San Diego, California, USA",
    orders: 0,
    spent: 0,
  },
];

const CustomersDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = rows[id]; // 🔥 index bo‘yicha user olish

  if (!user) {
    return <h2>User not found</h2>;
  }

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [age, setAge] = React.useState("");

  const handleChange2 = (event) => {
    setAge(event.target.value);
  };

  return (
    <div className="CustomersDetails">
      <div className="CustomersDetailsNavigate">
        <button
          type="button"
          onClick={() => navigate("/Customers/list")}
          className="CustomersDetailsNavigateBTN"
        >
          <IoArrowBackOutline className="CustomersDetailsNavigateBTN_icon" />
          Customers
        </button>
      </div>
      <div className="CustomersDetailsUser">
        <div className="CustomersDetailsUserLeft">
          <img
            src={user.img}
            alt={user.name}
            className="CustomersDetailsUserIMG"
          />
          <div className="CustomersDetailsUserTitle">
            <h2 className="CustomersDetailsUserTitleH2">{user.email}</h2>
            <p className="CustomersDetailsUserTitleP">
              user_id:{" "}
              <span className="CustomersDetailsUserTitleSpan">{id}</span>
            </p>
          </div>
        </div>
        <div className="CustomersDetailsUserBTNS">
          <button className="CustomersDetailsUserEdit">
            Edit <TbPencil className="CustomersDetailsUserEditIcon" />
          </button>
          <button className="CustomersDetailsUserActions">
            Actions{" "}
            <MdKeyboardArrowDown className="CustomersDetailsUserActionsIcon" />
          </button>
        </div>
      </div>
      <div className="CustomersDetailsMain">
        <Box sx={{ width: "100%" }}>
          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
                sx={{
                  "& .MuiTab-root": {
                    textTransform: "none", // Tab nomlari katta harf emas
                  },
                }}
              >
                <Tab label="Details" {...a11yProps(0)} />
                <Tab label="Invoices" {...a11yProps(1)} />
                <Tab label="Logs" {...a11yProps(3)} />
              </Tabs>
            </Box>
          </Box>

          <CustomTabPanel value={value} index={0}>
            <div className="CestomersDetailsMain">
              <div className="CustomersDetailsMainLeft box_shadow">
                <h4>Basic Details</h4>
                <h5>Email</h5>
                <p className="paragrf_gry">{user.email}</p>
                <hr className="hr" />
                <h5>Phone</h5>
                <p className="paragrf_gry">+55 748 327 439</p>
                <hr className="hr" />
                <h5>Country</h5>
                <p className="paragrf_gry">{user.location.split(",").pop()}</p>
                <hr className="hr" />
                <h5>State/Region</h5>
                <p className="paragrf_gry">{user.location.split(",")[1]}</p>
                <hr className="hr" />
                <h5>Address 1</h5>
                <p className="paragrf_gry">{user.location.split(",")[0]}</p>
                <hr className="hr" />
                <h5>Address 2</h5>
                <p className="paragrf_gry">House #25</p>
                <hr className="hr" />
                <h4>Reset Password</h4>
              </div>
              <div className="CustomersDetailsMainRight">
                <div className="CustomersDetailsMainRightUp CustomersDetailsMainLeft box_shadow">
                  <h4>Payment</h4>
                  <h5 className="CustomersDetailsMainRightUpH5">
                    Credit Card
                    <span className="paragrf_gry">
                      **** **** **** **** 4142
                    </span>
                  </h5>
                  <hr className="hr" />
                  <h5 className="CustomersDetailsMainRightUpH5">
                    Paid <span className="paragrf_gry">2 ($50.00)</span>
                  </h5>
                  <hr className="hr" />
                  <h5 className="CustomersDetailsMainRightUpH5">
                    Draft <span className="paragrf_gry">1 ($5.00)</span>
                  </h5>
                  <hr className="hr" />
                  <h5 className="CustomersDetailsMainRightUpH5">
                    State/Region <span className="paragrf_gry">2 ($50.00)</span>
                  </h5>
                  <hr className="hr" />
                  <h5 className="CustomersDetailsMainRightUpH5">
                    Unpaid/Due <span className="paragrf_gry">1 ($12.00)</span>
                  </h5>
                  <hr className="hr" />
                  <h5 className="CustomersDetailsMainRightUpH5">
                    Refunded <span className="paragrf_gry">0 ($0.00)</span>
                  </h5>
                  <hr className="hr" />
                  <h5 className="CustomersDetailsMainRightUpH5">
                    Gross Income <span className="paragrf_gry">$1,200.00</span>
                  </h5>
                  <hr className="hr" />
                  <div className="CustomersDetailsMainRightUpButtons">
                    <button
                      type="button"
                      className="CustomersDetailsMainRightUpButton"
                    >
                      Create Invoice
                    </button>
                    <button
                      type="button"
                      className="CustomersDetailsMainRightUpButton"
                    >
                      Resend Due Invoices
                    </button>
                  </div>
                </div>
                <div className="CustomersDetailsMainRightBeetwan  box_shadow">
                  <div className="CustomersDetailsMainRightBeetwanUp">
                    <h4>Emails</h4>
                    <Box sx={{ minWidth: 120 }}>
                      <FormControl sx={{ width: "320px" }}>
                        <InputLabel id="demo-simple-select-label">
                          E-mail
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          value={age}
                          label="Age"
                          onChange={handleChange2}
                        >
                          <MenuItem value="Resend last invoice">
                            Resend last invoice
                          </MenuItem>
                          <MenuItem value="Download invoice PDF">
                            Download invoice PDF
                          </MenuItem>
                          <MenuItem value="View payment history">
                            View payment history
                          </MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                    <button className="CustomersDetailsMainRightBeetwanButton">
                      Send email <FaArrowRight className="Icon" />
                    </button>
                  </div>
                  <div className="CustomersDetailsMainRightBeetwanTabl">
                    <div className="CustomersDetailsMainRightBeetwanTablHeader">
                      <h4 className="CustomersDetailsMainRightBeetwanTablHeaderLi">
                        Mail Type
                      </h4>
                      <h4 className="CustomersDetailsMainRightBeetwanTablHeaderLi">
                        Date
                      </h4>
                    </div>
                    <div className="CustomersDetailsMainRightBeetwanTablRow">
                      <h5 className="CustomersDetailsMainRightBeetwanTablHeaderLi">
                        Order confirmation
                      </h5>{" "}
                      <p className="CustomersDetailsMainRightBeetwanTablHeaderLi">
                        29/01/2024 | 09:45
                      </p>
                    </div>
                    <hr className="hr" />
                    <div className="CustomersDetailsMainRightBeetwanTablRow">
                      <h5 className="CustomersDetailsMainRightBeetwanTablHeaderLi">
                        Order confirmation
                      </h5>{" "}
                      <p className="CustomersDetailsMainRightBeetwanTablHeaderLi">
                        28/01/2024 | 03:30
                      </p>
                    </div>
                  </div>
                </div>
                <div className="CustomersDetailsMainRightBottom box_shadow">
                  <h4>Data Management</h4>
                  <button
                    type="button"
                    className="CustomersDetailsMainRightBottomButton"
                  >
                    Delete Account
                  </button>
                  <p className="paragrf_gry">
                    Remove this customer’s chart if he requested that, if not
                    please be aware that what has been deleted can never brought
                    back
                  </p>
                </div>
              </div>
            </div>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            Item Two
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            Item Three
          </CustomTabPanel>
        </Box>
      </div>
    </div>
  );
};

export default CustomersDetails;
