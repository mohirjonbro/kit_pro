import "./Crypto.css";
import { CgMathPlus } from "react-icons/cg";
import { HiDotsHorizontal } from "react-icons/hi";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { GoArrowDownRight } from "react-icons/go";
import { GoArrowUpRight } from "react-icons/go";
import { FiArrowDownRight } from "react-icons/fi";
import { FiArrowUpRight } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";
import { GoArrowSwitch } from "react-icons/go";

import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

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
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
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

import logo_bitcoin from "../../../assets/Crypto/logo-bitcoin.svg.png";
import logo_eth from "../../../assets/Crypto/logo-eth.svg.png";
import cart from "../../../assets/Crypto/div.MuiBox-root.png";
import chec from "../../../assets/Crypto/chec.png";
import {
  ChartContainer,
  LinePlot,
  AreaPlot,
  lineElementClasses,
  markElementClasses,
} from "@mui/x-charts";
import { PieChart } from "@mui/x-charts/PieChart";

const data = [
  { label: "Bitcoin", value: 58.859, color: "#6366F1" },
  { label: "Ethereum", value: 40.609, color: "#06AED4" },
  { label: "US Dollars", value: 40.012, color: "#F79009" },
];

const xLabels = [
  "Page A",
  "Page B",
  "Page C",
  "Page D",
  "Page E",
  "Page F",
  "Page G",
  "Page H",
  "Page J",
  "Page K",
  "Page L",
  "Page M",
  "Page N",
  "Page O",
  "Page P",
  "Page Q",
  "Page R",
  "Page S",
  "Page T",
  "Page U",
  "Page V",
  "Page Y",
  "Page X",
  "Page Z",
  "Page W",
  "Page I",
];

const Crypto = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const settings = {
    margin: { right: 5 },
    width: 220,
    height: 220,
    hideLegend: true,
  };

  const pData_1 = [
    0, 500, 300, 800, 400, 700, 100, 400, 459, 1098, 1800, 1908, 1800, 1500,
    2100, 1899, 3000, 1500, 3908, 2800, 3800, 4300, 5000, 2400, 1398, 1800,
  ];

  const pData_2 = [
    200, 550, 330, 685, 420, 798, 900, 500, 3000, 2600, 3750, 850, 2900, 2500,
    2150, 1980, 1100, 120, 440, 2150, 340, 1160, 1350, 2165, 2170, 1160,
  ];

  return (
    <div className="Crypto">
      <div className="analytics_bottom_header">
        <h2 className="analytics_bottom_header_h">Crypto</h2>
        <button className="analytics_bottom_header_button">
          <CgMathPlus className="E_Commerce_header_refresh" /> Add Wallet
        </button>
      </div>
      <div className="Crypto_main">
        <div className="Crypto_main_up">
          <div className="Crypto_main_up_left box_shadow">
            <div className="Crypto_main_up_left_header">
              <div className="Crypto_main_up_left_header_heading">
                <h4 className="Crypto_main_up_left_header_heading_h4">
                  0.7568{" "}
                  <span className="Crypto_main_up_left_header_heading_span">
                    {" "}
                    BTC
                  </span>
                </h4>
                <p className="paragrf_gry">$16,213.20</p>
              </div>
              <HiDotsHorizontal className="Crypto_main_left_header_dots" />
            </div>

            <div className="Crypto_main_up_left_graph">
              <ChartContainer
                className="LineChat"
                height={140}
                series={[
                  {
                    type: "line",
                    data: pData_1,
                    area: true,
                  },
                ]}
                xAxis={[
                  { scaleType: "point", data: xLabels, position: "none" },
                ]}
                yAxis={[{ position: "none" }]}
                sx={{
                  [`& .${lineElementClasses.root}`]: {
                    stroke: "#8884d8",
                    strokeWidth: 2,
                  },
                  [`& .${markElementClasses.root}`]: {
                    stroke: "#8884d8",
                    fill: "#8884d8",
                    r: 4,
                    strokeWidth: 2,
                  },
                  "& .MuiAreaElement-root": {
                    fill: "url(#shadowGradientBlue)",
                  },
                }}
              >
                <defs>
                  <linearGradient
                    id="shadowGradientBlue"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#8884d8" stopOpacity="0.4" />
                    <stop offset="30%" stopColor="#8884d8" stopOpacity="0.25" />
                    <stop offset="60%" stopColor="#8884d8" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#8884d8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <AreaPlot />
                <LinePlot />
              </ChartContainer>
            </div>

            <div className="Crypto_main_up_left_bottom">
              <img
                src={logo_bitcoin}
                alt="logo-bitcoin"
                className="Crypto_main_up_left_bottom_img"
              />
              <b className="Crypto_main_up_left_bottom_b">
                BTC/USD{" "}
                <span className="Crypto_main_up_left_bottom_span">
                  <IoIosArrowUp className="Crypto_main_up_left_bottom_icon" />{" "}
                  0.56%
                </span>
              </b>
            </div>
          </div>
          <div className="Crypto_main_up_left box_shadow">
            <div className="Crypto_main_up_left_header">
              <div className="Crypto_main_up_left_header_heading">
                <h4 className="Crypto_main_up_left_header_heading_h4">
                  2.0435{" "}
                  <span className="Crypto_main_up_left_header_heading_span">
                    {" "}
                    ETH
                  </span>
                </h4>
                <p className="paragrf_gry">$9,626.80</p>
              </div>
              <HiDotsHorizontal className="Crypto_main_left_header_dots" />
            </div>

            <div className="Crypto_main_up_left_graph">
              <ChartContainer
                className="LineChat"
                height={140}
                series={[
                  {
                    type: "line",
                    data: pData_2,
                    area: true,
                  },
                ]}
                xAxis={[
                  { scaleType: "point", data: xLabels, position: "none" },
                ]}
                yAxis={[{ position: "none" }]}
                sx={{
                  [`& .${lineElementClasses.root}`]: {
                    stroke: "#06AED4",
                    strokeWidth: 2,
                  },
                  [`& .${markElementClasses.root}`]: {
                    stroke: "#06AED4",
                    fill: "#06AED4",
                    r: 4,
                    strokeWidth: 2,
                  },
                  "& .MuiAreaElement-root": {
                    fill: "url(#shadowGradientCyan)",
                  },
                }}
              >
                <defs>
                  <linearGradient
                    id="shadowGradientCyan"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#06AED4" stopOpacity="0.5" />
                    <stop offset="25%" stopColor="#06AED4" stopOpacity="0.35" />
                    <stop offset="50%" stopColor="#06AED4" stopOpacity="0.2" />
                    <stop offset="75%" stopColor="#06AED4" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#06AED4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <AreaPlot />
                <LinePlot />
              </ChartContainer>
            </div>

            <div className="Crypto_main_up_left_bottom">
              <img
                src={logo_eth}
                alt="logo-bitcoin"
                className="Crypto_main_up_left_bottom_img"
              />
              <b className="Crypto_main_up_left_bottom_b">
                ETH/USD{" "}
                <span className="Crypto_main_up_beetwen_bottom_span">
                  <IoIosArrowDown className="Crypto_main_up_left_bottom_icon" />{" "}
                  -0.32%
                </span>
              </b>
            </div>
          </div>
          <div className="Crypto_main_up_rift box_shadow">
            <img
              src={cart}
              alt="cart_img"
              className="Crypto_main_up_rift_img"
            />
          </div>
        </div>
        <div className="Crypto_main_bottom">
          <div className="Crypto_main_bottom_left">
            <div className="Crypto_main_bottom_left_up box_shadow">
              <div className="E_Commerce_main_left_up_carts_header ">
                <h3 className="E_Commerce_main_left_up_carts_header_h E_Commerce_main_bottom_rift_header_h">
                  Current Balance
                  <span className="E_Commerce_main_bottom_rift_header_span">
                    Balance across all your accounts
                  </span>
                </h3>
              </div>

              <div className="Crypto_main_bottom_left_up_main">
                <div className="Crypto_main_bottom_left_up_main_PieChart">
                  <PieChart
                    series={[
                      { innerRadius: 65, outerRadius: 100, data, arcLabel: "" },
                    ]}
                    height={220}
                    {...settings}
                  />
                </div>
                <div className="Crypto_main_bottom_left_up_main_list">
                  <div className="Crypto_main_bottom_left_up_main_list_titl">
                    <p className="paragrf_gry">TOTAL BALANCE</p>
                    <h3 className="Crypto_main_bottom_left_up_main_list_titl_h3">
                      $35,916.81
                    </h3>
                  </div>
                  <div className="Crypto_main_bottom_left_up_main_list_ul">
                    {data.map((item, index) => {
                      return (
                        <div
                          key={index}
                          className="E_Commerce_main_bottom_rift_list_elements"
                        >
                          <div className="E_Commerce_main_bottom_rift_list_elements_name">
                            <div
                              className="E_Commerce_main_bottom_rift_list_elements_circle"
                              style={{ backgroundColor: item.color }}
                            ></div>
                            <b className="E_Commerce_main_bottom_rift_list_elements_b">
                              {item.label}
                            </b>
                          </div>
                          <p className="E_Commerce_main_bottom_rift_list_elements_p">
                            ${item.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <hr className="Crypto_main_bottom_left_up_hr" />
              <div className="Crypto_main_bottom_left_up_footer">
                <button className="Crypto_main_bottom_left_up_footer_button">
                  Add funds <GoArrowUpRight className="icon" />
                </button>
                <button className="Crypto_main_bottom_left_up_footer_button">
                  Transfer funds <GoArrowDownRight className="icon" />
                </button>
              </div>
            </div>
            <div className="Crypto_main_bottom_left_bottom box_shadow">
              <div className="E_Commerce_main_left_up_carts_header Crypto_main_bottom_left_bottom_header">
                <h3 className="E_Commerce_main_left_up_carts_header_h">
                  Transactions
                </h3>
              </div>
              <div className="Crypto_main_bottom_left_bottom_main">
                <ul className="Crypto_main_bottom_left_bottom_main_ul">
                  <li className="Crypto_main_bottom_left_bottom_main_li">
                    <div className="Crypto_main_bottom_left_bottom_main_li_left">
                      <div className="Crypto_main_bottom_left_bottom_main_li_left_circul_green">
                        <FiArrowUpRight className="Crypto_main_bottom_left_bottom_main_li_icon_green" />
                      </div>
                      <b className="Crypto_main_up_left_bottom_b">
                        Buy BTC{" "}
                        <span className="paragrf_gry">
                          01.29.2024 / 09:36 AM
                        </span>
                      </b>
                    </div>
                    <b className="Crypto_main_bottom_left_bottom_main_li_green">
                      + 0.1337 BTC{" "}
                      <span className="paragrf_gry">$4,805.00</span>
                    </b>
                  </li>
                  <li className="Crypto_main_bottom_left_bottom_main_li">
                    <div className="Crypto_main_bottom_left_bottom_main_li_left">
                      <div className="Crypto_main_bottom_left_bottom_main_li_left_circul_red">
                        <FiArrowDownRight className="Crypto_main_bottom_left_bottom_main_li_icon_red" />
                      </div>
                      <b className="Crypto_main_up_left_bottom_b">
                        Buy BTC{" "}
                        <span className="paragrf_gry">
                          01.24.2024 / 08:47 AM
                        </span>
                      </b>
                    </div>
                    <b className="Crypto_main_bottom_left_bottom_main_li_red">
                      - 0.2105 BTC{" "}
                      <span className="paragrf_gry">$2,344.00</span>
                    </b>
                  </li>
                </ul>
              </div>
              <b className="analytics_graph_1_text_b">
                See all <FaArrowRight />
              </b>
            </div>
          </div>
          <div className="Crypto_main_bottom_rift">
            <div className="Crypto_main_bottom_rift_up box_shadow">
              <Box sx={{ width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: 0,
                    paddingLeft: "18px",
                  }}
                >
                  <h4 style={{ margin: 0, fontSize: "20px" }}>Operation</h4>

                  <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                    sx={{
                      borderBottom: "none",
                    }}
                  >
                    <Tab label="Buy" {...a11yProps(0)} />
                    <Tab label="Sell" {...a11yProps(1)} />
                  </Tabs>
                </Box>

                <CustomTabPanel value={value} index={0}>
                  <div className="Crypto_main_bottom_rift_up_main">
                    <div className="Crypto_main_bottom_rift_up_main_forom">
                      <p className="Crypto_main_bottom_rift_up_main_from_labl  ">
                        From
                        <img
                          src={logo_bitcoin}
                          alt="logo bitcoin"
                          className="Crypto_main_bottom_rift_up_main_from_img"
                        />
                      </p>
                      <input
                        type="number"
                        className="Crypto_main_bottom_rift_up_main_from_input"
                      />
                    </div>
                    <GoArrowSwitch className="Crypto_main_bottom_rift_up_main_from_icon" />

                    <div className="Crypto_main_bottom_rift_up_main_forom">
                      <p className="Crypto_main_bottom_rift_up_main_from_labl  ">
                        To
                        <img
                          src={logo_eth}
                          alt="logo bitcoin"
                          className="Crypto_main_bottom_rift_up_main_from_img"
                        />
                      </p>
                      <input
                        type="number"
                        className="Crypto_main_bottom_rift_up_main_from_input"
                      />
                    </div>
                    <p className="paragrf_gry">1 BTC = $20,024.90</p>
                    <button className="Crypto_main_bottom_rift_up_main_forom_button">
                      Buy Ethereum
                    </button>
                  </div>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                  <div className="Crypto_main_bottom_rift_up_main">
                    <div className="Crypto_main_bottom_rift_up_main_forom">
                      <p className="Crypto_main_bottom_rift_up_main_from_labl  ">
                        To
                        <img
                          src={logo_eth}
                          alt="logo bitcoin"
                          className="Crypto_main_bottom_rift_up_main_from_img"
                        />
                      </p>
                      <input
                        type="number"
                        className="Crypto_main_bottom_rift_up_main_from_input"
                      />
                    </div>
                    <GoArrowSwitch className="Crypto_main_bottom_rift_up_main_from_icon" />

                    <div className="Crypto_main_bottom_rift_up_main_forom">
                      <p className="Crypto_main_bottom_rift_up_main_from_labl  ">
                        From
                        <img
                          src={logo_bitcoin}
                          alt="logo bitcoin"
                          className="Crypto_main_bottom_rift_up_main_from_img"
                        />
                      </p>
                      <input
                        type="number"
                        className="Crypto_main_bottom_rift_up_main_from_input"
                      />
                    </div>
                    <p className="paragrf_gry">1 BTC = $20,024.90</p>
                    <button className="Crypto_main_bottom_rift_up_main_forom_button">
                      Sell Ethereum
                    </button>
                  </div>
                </CustomTabPanel>
              </Box>
            </div>
            <div className="Crypto_main_bottom_rift_bottom box_shadow">
              <img
                src={chec}
                alt="img"
                className="Crypto_main_bottom_rift_bottom_img"
              />
              <h3 className="Crypto_main_bottom_rift_bottom_h3">
                Upgrade your account to PRO.
              </h3>
              <p className="Crypto_main_bottom_rift_bottom_p">
                Unlock exclusive features like Test Networks, Test Swaps, and
                more.
              </p>
              <button className="Crypto_main_bottom_rift_bottom_button">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crypto;
