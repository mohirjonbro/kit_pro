import "./Account.css";
import user_img from "../../../assets/Account/user_img.png";
import userIcon from "../../../assets/Account/userIcon.png";
import userIcon_2 from "../../../assets/Account/userIcon_2.png";

import { HiDotsHorizontal } from "react-icons/hi";
import { FaRegEnvelope } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";

import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import Switch from "@mui/material/Switch";

import Link from "@mui/material/Link";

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
      {value === index && <Box sx={{ p: 4 }}>{children}</Box>}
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

const Account = () => {
  const [value, setValue] = React.useState(0);
  const [checked1, setChecked1] = React.useState(true);
  const [checked2, setChecked2] = React.useState(false);
  const [checked3, setChecked3] = React.useState(true);
  const [checked4, setChecked4] = React.useState(true);
  const [checked5, setChecked5] = React.useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSwitchChange1 = (event) => {
    setChecked1(event.target.checked);
  };

  const handleSwitchChange2 = (event) => {
    setChecked2(event.target.checked);
  };

  const handleSwitchChange3 = (event) => {
    setChecked3(event.target.checked);
  };

  const handleSwitchChange4 = (event) => {
    setChecked4(event.target.checked);
  };

  const handleSwitchChange5 = (event) => {
    setChecked5(event.target.checked);
  };

  const CartCash = [
    {
      balance: 0.0,
      cardStatus: "Startup",
    },
    {
      balance: 4.99,
      cardStatus: "Startup",
    },
    {
      balance: 29.99,
      cardStatus: "Business",
    },
  ];

  const billingDetails = [
    {
      name: "Billing name",
      valu: "John Doe",
    },
    {
      name: "Card number",
      valu: "**** 1111",
    },
    {
      name: "Country",
      valu: "Germany",
    },
    {
      name: "Zip / Postal code",
      valu: "667123",
    },
  ];

  const invoiceHistory = [
    {
      day: "01 Jan 2024",
      price: 4.99,
      link: "/",
    },
    {
      day: "01 Dec 2023",
      price: 4.99,
      link: "/",
    },
    {
      day: "01 Nov 2023",
      price: 4.99,
      link: "/",
    },
  ];

  return (
    <div className="Account">
      <div className="Account_header">
        <h2 className="Account_h2">Account</h2>
      </div>

      <Box sx={{ width: "100%" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            sx={{
              "& .MuiTab-root": {
                textTransform: "none",
              },
            }}
          >
            <Tab label="General" {...a11yProps(0)} />
            <Tab label="Billing" {...a11yProps(1)} />
            <Tab label="Team" {...a11yProps(2)} />
            <Tab label="Notifications" {...a11yProps(3)} />
            <Tab label="Security" {...a11yProps(4)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <div className="Account_General">
            <div className="Account_General_card box_shadow ">
              <div className="Account_General_card_left ">
                <h3 className="Account_General_card_left_h3">Basic details</h3>
              </div>
              <div className="Account_General_card_rift">
                <div className="Account_General_card_rift_user">
                  <div className="Account_General_card_rift_user_img_circul">
                    <img
                      src={user_img}
                      alt="user_img"
                      className="Account_General_card_rift_user_img"
                    />
                  </div>
                  <h4 className="Account_General_card_rift_user_h4">Change</h4>
                </div>
                <div className="Account_General_card_rift_form">
                  <div className="Account_General_card_rift_form_input">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        "& > :not(style)": { m: 1 },
                      }}
                    >
                      <TextField
                        label="Full Name"
                        variant="outlined"
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              border: "none", // border yo‘q
                            },
                            "&:hover fieldset": {
                              border: "none", // hover bo‘lganda ham yo‘q
                            },
                            "&.Mui-focused fieldset": {
                              border: "none", // fokusda ham yo‘q
                            },
                          },
                          "& .MuiInputBase-input": {
                            outline: "none", // input outline olib tashlash
                          },
                          "& label.Mui-focused": {
                            color: "inherit", // fokusda label rangi o‘zgarmasin
                          },
                        }}
                      />
                    </Box>
                  </div>
                  <button className="Account_General_card_rift_form_button">
                    Save
                  </button>
                </div>
                <div className="Account_General_card_rift_form">
                  <div className="Account_General_card_rift_form_input">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        "& > :not(style)": { m: 1 },
                      }}
                    >
                      <TextField
                        label="Email Address *"
                        variant="outlined"
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              border: "none", // border yo‘q
                            },
                            "&:hover fieldset": {
                              border: "none", // hover bo‘lganda ham yo‘q
                            },
                            "&.Mui-focused fieldset": {
                              border: "none", // fokusda ham yo‘q
                            },
                          },
                          "& .MuiInputBase-input": {
                            outline: "none", // input outline olib tashlash
                          },
                          "& label.Mui-focused": {
                            color: "inherit", // fokusda label rangi o‘zgarmasin
                          },
                        }}
                      />
                    </Box>
                  </div>
                  <button className="Account_General_card_rift_form_button">
                    Edit
                  </button>
                </div>
              </div>
            </div>
            <div className="Account_General_card box_shadow ">
              <div className="Account_General_card_left ">
                <h3 className="Account_General_card_left_h3">Public profile</h3>
              </div>
              <div className="Account_General_card_rift">
                <div className="Account_General_card_rift_item">
                  <div className="Account_General_card_rift_item_text">
                    <h4 className="Account_General_card_rift_item_text">
                      Make Contact Info Public
                    </h4>
                    <p className="paragrf_gry">
                      Means that anyone viewing your profile will be able to see
                      your contacts details.
                    </p>
                  </div>
                  <Switch
                    checked={checked1}
                    onChange={handleSwitchChange1}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                </div>
                <hr className="Account_General_card_rift_hr" />
                <div className="Account_General_card_rift_item">
                  <div className="Account_General_card_rift_item_text">
                    <h4 className="Account_General_card_rift_item_text">
                      Available to hire
                    </h4>
                    <p className="paragrf_gry">
                      Toggling this will let your teammates know that you are
                      available for acquiring new projects.
                    </p>
                  </div>
                  <Switch
                    checked={checked2}
                    onChange={handleSwitchChange2}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                </div>
              </div>
            </div>
            <div className="Account_General_card box_shadow">
              <div className="Account_General_card_left ">
                <h3 className="Account_General_card_left_h3">Delete Account</h3>
              </div>
              <div className="Account_General_card_rift">
                <h4>
                  Delete your account and all of your source data. This is
                  irreversible.
                </h4>
                <button className="Account_General_card_rift_bottom_button">
                  Delete account
                </button>
              </div>
            </div>
          </div>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <div className="Billing_main">
            <div className="Billing_main_up box_shadow">
              <div className="Billing_main_up_titl">
                <h3 className="Billing_main_up_titl_h4">Change Plan</h3>
                <p className="paragrf_gry">
                  You can upgrade and downgrade whenever you want
                </p>
              </div>
              <div className="Billing_main_up_carts">
                {CartCash.map((item, index) => {
                  return (
                    <div key={index} className="Billing_main_up_carts_cart">
                      <div className="Billing_main_up_carts_cart_vektor"></div>
                      <h3 className="Billing_main_up_carts_cart_balance">
                        ${item.balance.toFixed(2)}{" "}
                        <span className="paragrf_gry">/mo</span>
                      </h3>
                      <div className="Billing_main_up_carts_cart_bottom">
                        <b className="Billing_main_up_carts_cart_status">
                          {item.cardStatus}
                        </b>
                        <div className="Link">
                          <Link>Using now</Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <hr className="Billing_main_up_hr" />
              <div className="Billing_main_up_table">
                {billingDetails.map((item, index) => {
                  return (
                    <div key={index} className="Billing_main_up_table_li">
                      <b className="Billing_main_up_table_li_b">{item.name}</b>
                      <p className="paragrf_gry">{item.valu}</p>
                    </div>
                  );
                })}
              </div>
              <div className="Billing_main_up_table_footer">
                <p className="paragrf_gry">
                  We cannot refund once you purchased a subscription, but you
                  can always <Link>Cancel</Link>
                </p>
              </div>
              <div className="Billing_main_up_footer">
                <button type="button" className="Billing_main_up_footer_button">
                  Upgrade Plan
                </button>
              </div>
            </div>
            <div className="Billing_main_bottom box_shadow">
              <div className="Billing_main_up_titl pading">
                <h3 className="Billing_main_up_titl_h4">Invoice history</h3>
                <p className="paragrf_gry">
                  You can view and download all your previous invoices here. If
                  you’ve just made a payment, it may take a few hours for it to
                  appear in the table below.
                </p>
              </div>
              <div className="Billing_main_bottom_table">
                <div className="Billing_main_bottom_table_header ">
                  <h4 className="Billing_main_bottom_table_header_h4">Date</h4>
                  <h4 className="Billing_main_bottom_table_header_h4_2 ">
                    Total (incl. tax)
                  </h4>
                </div>
                {invoiceHistory.map((item, index) => {
                  return (
                    <div key={index} className="Billing_main_bottom_table_list">
                      <p className="Billing_main_bottom_table_list_day ">
                        {item.day}
                      </p>
                      <div className="Billing_main_bottom_table_list_rif">
                        <p className="Billing_main_bottom_table_list_price">
                          ${item.price}
                        </p>

                        <Link
                          to={item.link}
                          className="Billing_main_bottom_table_list_link"
                        >
                          View Invoice
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <div className="AccountTeam box_shadow ">
            <div className="AccountTeam_hrader">
              <div className="AccountTeam_hrader_title">
                <h3 className="AccountTeam_hrader_title_h3">Invite members</h3>
                <p className="paragrf_gry">
                  You currently pay for 2 Editor Seats.
                </p>
              </div>
              <div className="AccountTeam_hrader_sendGmail">
                <div className="AccountTeam_hrader_sendGmail_input">
                  <p className="AccountTeam_hrader_sendGmail_input_p">
                    Email address
                  </p>
                  <div className="AccountTeam_hrader_sendGmail_input_bottom">
                    <FaRegEnvelope className="AccountTeam_hrader_sendGmail_input_bottom_envelope" />{" "}
                    <input
                      type="email"
                      className="AccountTeam_hrader_sendGmail_input_bottom_input"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="AccountTeam_hrader_sendGmail_buton"
                >
                  Send Invite
                </button>
              </div>
            </div>
            <div className="AccountTeam_list">
              <div className="AccountTeam_list_header">
                <h4 className="AccountTeam_list_header_h4_1">Member</h4>
                <h4 className="AccountTeam_list_header_h4_2">Role</h4>
              </div>
              <div className="AccountTeam_list_li">
                <div className="AccountTeam_list_li_left">
                  <img
                    src={userIcon}
                    alt="img"
                    className="AccountTeam_list_li_left_img"
                  />
                  <div className="AccountTeam_list_li_left_title">
                    <h5 className="AccountTeam_list_li_left_title_h5">
                      Cao Yu
                    </h5>
                    <p className="paragrf_gry">cao.yu@devias.io</p>
                  </div>
                </div>
                <div className="AccountTeam_list_beetwan">
                  <h5 className="AccountTeam_list_beetwan_h5">Owner</h5>
                  <HiDotsHorizontal className="Crypto_main_left_header_dots AccountTeam_list_beetwan_icon" />
                </div>
              </div>
              <hr className="hr" />
              <div className="AccountTeam_list_li">
                <div className="AccountTeam_list_li_left">
                  <img
                    src={userIcon_2}
                    alt="img"
                    className="AccountTeam_list_li_left_img"
                  />
                  <div className="AccountTeam_list_li_left_title">
                    <h5 className="AccountTeam_list_li_left_title_h5">
                      Siegbert Gottfried
                    </h5>
                    <p className="paragrf_gry">siegbert.gottfried@devias.io</p>
                  </div>
                </div>
                <div className="AccountTeam_list_beetwan">
                  <h5 className="AccountTeam_list_beetwan_h5_2">Standard</h5>
                  <HiDotsHorizontal className="Crypto_main_left_header_dots AccountTeam_list_beetwan_icon" />
                </div>
              </div>
            </div>
          </div>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <div className="AccountNotifications box_shadow">
            <div className="AccountNotifications_up">
              <div className="AccountNotifications_up_title">
                <h3 className="AccountNotifications_up_title_h3">Email</h3>
              </div>
              <div className="AccountNotifications_up_section">
                <div className="AccountNotifications_up_section_li">
                  <div className="AccountNotifications_up_section_li_paragrf">
                    <h4>Product updates</h4>
                    <p className="paragrf_gry">
                      News, announcements, and product updates.
                    </p>
                  </div>
                  <Switch
                    checked={checked3}
                    onChange={handleSwitchChange3}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                </div>
                <hr className="hr" />
                <div className="AccountNotifications_up_section_li">
                  <div className="AccountNotifications_up_section_li_paragrf">
                    <h4>Security updates</h4>
                    <p className="paragrf_gry">
                      Important notifications about your account security.
                    </p>
                  </div>
                  <Switch
                    checked={checked4}
                    onChange={handleSwitchChange4}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                </div>
              </div>
            </div>
            <hr className="hr" />
            <div className="AccountNotifications_up">
              <div className="AccountNotifications_up_title">
                <h3 className="AccountNotifications_up_title_h3">
                  Phone notifications
                </h3>
              </div>
              <div className="AccountNotifications_up_section">
                <div className="AccountNotifications_up_section_li">
                  <div className="AccountNotifications_up_section_li_paragrf">
                    <h4>Security updates</h4>
                    <p className="paragrf_gry">
                      Important notifications about your account security.
                    </p>
                  </div>
                  <Switch
                    checked={checked5}
                    onChange={handleSwitchChange5}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                </div>
                <hr className="hr" />
              </div>
            </div>
          </div>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <div className="AccountSecurity">
            <div className="Account_General_card box_shadow ">
              <div className="Account_General_card_left ">
                <h3 className="Account_General_card_left_h3">
                  Change password
                </h3>
              </div>
              <div className="Account_General_card_rift">
                <div className="Account_General_card_rift_form">
                  <div className="Account_General_card_rift_form_input">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        "& > :not(style)": { m: 1 },
                      }}
                    >
                      <TextField
                        label="Password"
                        variant="outlined"
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              border: "none", // border yo‘q
                            },
                            "&:hover fieldset": {
                              border: "none", // hover bo‘lganda ham yo‘q
                            },
                            "&.Mui-focused fieldset": {
                              border: "none", // fokusda ham yo‘q
                            },
                          },
                          "& .MuiInputBase-input": {
                            outline: "none", // input outline olib tashlash
                          },
                          "& label.Mui-focused": {
                            color: "inherit", // fokusda label rangi o‘zgarmasin
                          },
                        }}
                      />
                    </Box>
                  </div>
                  <button className="Account_General_card_rift_form_button blu">
                    Edit
                  </button>
                </div>
              </div>
            </div>
            <div className="AccountSecurity_carts box_shadow">
              <div className="AccountSecurity_carts_title">
                <h3>Multi Factor Authentication</h3>
              </div>
              <div className="AccountSecurity_carts_main">
                <div className="AccountSecurity_carts_main_cart">
                  <li className="AccountSecurity_carts_main_cart_indicator">
                    <span className="AccountSecurity_carts_main_cart_indicator_dot">
                      •
                    </span>{" "}
                    Off
                  </li>
                  <h4>Authenticator App</h4>
                  <p className="paragrf_gry padding_bottom">
                    Use an authenticator app to generate one time security
                    codes.
                  </p>
                  <button
                    type="button"
                    className="AccountSecurity_carts_main_cart_button"
                  >
                    Set Up <FaArrowRight />
                  </button>
                </div>
                <div className="AccountSecurity_carts_main_cart">
                  <li className="AccountSecurity_carts_main_cart_indicator">
                    <span className="AccountSecurity_carts_main_cart_indicator_dot">
                      •
                    </span>{" "}
                    Off
                  </li>
                  <h4>Text Message</h4>
                  <p className="paragrf_gry padding_bottom">
                    Use your mobile phone to receive security codes via SMS.
                  </p>
                  <button
                    type="button"
                    className="AccountSecurity_carts_main_cart_button"
                  >
                    Set Up <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
            <div className="AccountSecurity_table box_shadow">
              <div className="AccountSecurity_table_header">
                <h3>Login history</h3>
                <p className="paragrf_gry">Your recent login activity</p>
              </div>
              <div className="AccountSecurity_table_up">
                <h4 className="AccountSecurity_table_h4">Login type</h4>
                <h4 className="AccountSecurity_table_h4_beetwen">IP Address</h4>
                <h4 className="AccountSecurity_table_h4">Client</h4>
              </div>
              <div className="AccountSecurity_table_row">
                <b className="AccountSecurity_table_row_b AccountSecurity_table_h4">
                  Credential login{" "}
                  <span className="AccountSecurity_table_row_span">
                    on 08:14 AM 01/31/2024
                  </span>
                </b>
                <p className="AccountSecurity_table_row_span AccountSecurity_table_h4_beetwen">
                  95.130.17.84
                </p>
                <p className="AccountSecurity_table_row_span AccountSecurity_table_h4">
                  Chrome, Mac OS 10.15.7
                </p>
              </div>
              <hr className="hr" />
              <div className="AccountSecurity_table_row">
                <b className="AccountSecurity_table_row_b AccountSecurity_table_h4">
                  Credential login{" "}
                  <span className="AccountSecurity_table_row_span">
                    05:54 AM 01/31/2024{" "}
                  </span>
                </b>
                <p className="AccountSecurity_table_row_span AccountSecurity_table_h4_beetwen">
                  95.130.17.84
                </p>
                <p className="AccountSecurity_table_row_span AccountSecurity_table_h4">
                  Chrome, Mac OS 10.15.7
                </p>
              </div>
            </div>
          </div>
        </CustomTabPanel>
      </Box>
    </div>
  );
};

export default Account;
