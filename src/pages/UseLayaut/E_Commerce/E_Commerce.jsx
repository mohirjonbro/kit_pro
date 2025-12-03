import "./E_Commerce.css";
import { VscRefresh } from "react-icons/vsc";
import cart_1 from "../../../assets/E_Commerce/cart_1.png";
import cart_2 from "../../../assets/E_Commerce/cart_2.png";
import cart_3 from "../../../assets/E_Commerce/cart_3.png";
import { HiDotsHorizontal } from "react-icons/hi";
import { FaArrowRight } from "react-icons/fa";
import topProduct_1 from "../../../assets/E_Commerce/topPrice_1.png";
import topProduct_2 from "../../../assets/E_Commerce/topPrice_2.png";
import topProduct_4 from "../../../assets/E_Commerce/topPrice_4.png";
import topProduct_5 from "../../../assets/E_Commerce/topPrice_5.png";
import map from "../../../assets/E_Commerce/map.png";
import UnitedStates from "../../../assets/Analytics/UnitedStates.png";
import UnitedKingdom from "../../../assets/Analytics/UnitedKingdom.png";
import Canada from "../../../assets/Analytics/Canada.png";
import Germany from "../../../assets/Analytics/Germany.png";
import Spain from "../../../assets/Analytics/Spain.png";

import { GoImage } from "react-icons/go";
import { PieChart } from "@mui/x-charts/PieChart";

import {
  LineChart,
  lineElementClasses,
  markElementClasses,
} from "@mui/x-charts/LineChart";
import { axisClasses } from "@mui/x-charts/ChartsAxis";

const E_Commerce = () => {
  const settings = {
    margin: { right: 5 },
    width: 220,
    height: 220,
    hideLegend: true,
  };

  const data = [
    { label: "Strategy", value: 14.859, color: "#E5E7EB" },
    { label: "Outsourcing", value: 35.69, color: "#06AED4" },
    { label: "Marketing", value: 45.12, color: "#6366F1" },
    { label: "Other", value: 25.486, color: "#F79009" },
  ];

  const cauntry = [
    {
      img: UnitedStates,
      name: "United States",
      percentage: 60,
    },
    {
      img: Spain,
      name: "Spain",
      percentage: 20,
    },
    {
      img: UnitedKingdom,
      name: "United Kingdom",
      percentage: 10,
    },
    {
      img: Germany,
      name: "Germany",
      percentage: 5,
    },
    {
      img: Canada,
      name: "Canada",
      percentage: 5,
    },
  ];

  const carts = [
    {
      img: cart_1,
      name: "Sales",
      price: 152,
      color: "#FEF3F2",
    },
    {
      img: cart_2,
      name: "Cost",
      price: 99.7,
      color: "#FFFAEB",
    },
    {
      img: cart_3,
      name: "Profit",
      price: 32.1,
      color: "#F0FDF9",
    },
  ];

  const margin = { right: 24 };
  const uData = [
    4000, 3000, 2000, 2780, 1890, 2390, 3490, 2000, 2780, 1890, 2390, 3490,
  ];
  const pData = [
    2400, 1398, 9800, 3908, 4800, 3800, 4300, 2400, 1398, 9800, 3908, 4800,
  ];
  const xLabels = [
    "20 Jan",
    "21 Jan",
    "22 Jan",
    "23 Jan",
    "24 Jan",
    "25 Jan",
    "26 Jan",
    "27 Jan",
    "28 Jan",
    "29 Jan",
    "30 Jan",
    "31 Jan",
  ];

  const topProduct = [
    {
      img: topProduct_1,
      name: "Healthcare Erbology",
      amount: 13.153,
    },
    {
      img: topProduct_2,
      name: "Makeup Lancome Rouge",
      amount: 10.3,
    },
    {
      img: "",
      name: "Lounge Puff Fabric Slipper",
      amount: 5.3,
    },
    {
      img: topProduct_4,
      name: "Lounge Puff Fabric Slipper",
      amount: 1.203,
    },
    {
      img: topProduct_5,
      name: "Lounge Puff Fabric Slipper",
      amount: 254,
    },
  ];

  return (
    <div className="E_Commerce">
      <div className="analytics_bottom_header">
        <h2 className="analytics_bottom_header_h">E-Commerce</h2>
        <button className="analytics_bottom_header_button">
          <VscRefresh className="E_Commerce_header_refresh" /> Sync Data
        </button>
      </div>

      <div className="E_Commerce_main">
        <div className="E_Commerce_main_up">
          <div className="E_Commerce_main_left_up">
            <div className="E_Commerce_main_left_up_carts box_shadow">
              <div className="E_Commerce_main_left_up_carts_header">
                <h3 className="E_Commerce_main_left_up_carts_header_h">
                  Today's Stats
                </h3>
              </div>
              <div className="E_Commerce_main_left_up_carts_main">
                {carts.map((item, index) => {
                  return (
                    <div
                      key={index}
                      className="E_Commerce_main_left_up_carts_cart"
                      style={{ backgroundColor: item.color }}
                    >
                      <img
                        src={item.img}
                        alt="img"
                        className="E_Commerce_main_left_up_carts_cart_img"
                      />
                      <b className="E_Commerce_main_left_up_carts_cart_b">
                        <span className="E_Commerce_main_left_up_carts_cart_span">
                          {item.name}
                        </span>
                        ${item.price}k
                      </b>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="E_Commerce_main_left_up_graph box_shadow">
              <div className="E_Commerce_main_left_up_carts_header">
                <h3 className="E_Commerce_main_left_up_carts_header_h">
                  Sales Revenue
                </h3>
              </div>
              <LineChart
                height={300}
                series={[
                  { data: pData, label: "pv", id: "pvId" },
                  { data: uData, label: "uv", id: "uvId" },
                ]}
                xAxis={[{ scaleType: "point", data: xLabels }]}
                yAxis={[
                  {
                    id: "left-axis",
                    scaleType: "linear",
                    // ticklar va labelni yashiramiz, lekin grid qoladi
                    label: "",
                    tickMinStep: 1000, // optional: chiziqlar zichligini sozlash
                    tickLabelStyle: { display: "none" },
                    axisLine: false,
                  },
                ]}
                sx={{
                  // ✅ Chiziqlar va markerlar uchun umumiy qalinlik
                  [`.${lineElementClasses.root}, .${markElementClasses.root}`]:
                    {
                      strokeWidth: 3,
                    },

                  // ✅ 'uvId' seriyasi uchun chiziqni uzuq-uzuq qilish
                  [`.${lineElementClasses.root}[data-series="uvId"]`]: {
                    strokeDasharray: "5",
                  },

                  // ✅ uvId markerlarining rangi (masalan, ko‘k)
                  [`.${markElementClasses.root}[data-series-id="uvId"]`]: {
                    fill: "#1976d2", // bu uv grafik chizig‘iga mos rang
                  },

                  // ✅ pvId markerlarining rangi (masalan, yashil)
                  [`.${markElementClasses.root}[data-series-id="pvId"]`]: {
                    fill: "#2e7d32", // bu pv grafik chizig‘iga mos rang
                  },

                  // ✅ Y o‘q chizig‘i, belgilari va qiymatlarini yashirish
                  [`& .${axisClasses.left}`]: {
                    display: "none",
                  },
                  [`& .${axisClasses.bottom}`]: {
                    stroke: "#6c737f87",
                    strokeWidth: 0,
                  },
                }}
                margin={margin}
              />
            </div>
          </div>
          <div className="E_Commerce_main_rift_up box_shadow">
            <div className="E_Commerce_main_left_up_carts_header E_Commerce_main_rift_up_header">
              <h3 className="E_Commerce_main_left_up_carts_header_h">
                Top Selling Products
              </h3>
              <HiDotsHorizontal />
            </div>

            {topProduct.map((item, index) => {
              let a = item.img ? (
                <img
                  src={item.img}
                  alt="img"
                  className="E_Commerce_main_left_up_carts_img_styl"
                />
              ) : (
                <GoImage />
              );
              return (
                <div key={index} className="E_Commerce_main_rift_up_carts">
                  <div className="E_Commerce_main_rift_up_carts_img">{a}</div>
                  <div className="E_Commerce_main_rift_up_list_name">
                    <h4 className="E_Commerce_main_rift_up_h4">{item.name}</h4>
                    <p className="E_Commerce_main_rift_up_list_p">
                      in Accessories
                    </p>
                  </div>
                  <div className="E_Commerce_main_rift_up_list_price">
                    <span className="E_Commerce_main_rift_up_list_price_span">
                      {item.amount}
                    </span>
                    <p className="E_Commerce_main_rift_up_list_p">in sales</p>
                  </div>
                  <div className="E_Commerce_main_rift_up_list_num">
                    <h3 className="E_Commerce_main_rift_up_list_num">
                      #{index + 1}
                    </h3>
                  </div>
                </div>
              );
            })}
            <div className="E_Commerce_main_rift_up_bottom">
              <b className="analytics_graph_1_text_b">
                See All
                <FaArrowRight />
              </b>
            </div>
          </div>
        </div>
        <div className="E_Commerce_main_bottom">
          <div className="E_Commerce_main_bottom_left box_shadow">
            <div className="E_Commerce_main_left_up_carts_header">
              <h3 className="E_Commerce_main_left_up_carts_header_h">
                Sales by Country
              </h3>
            </div>
            <div className="E_Commerce_main_bottom_left_category">
              <div className="E_Commerce_main_bottom_left_map">
                <img
                  src={map}
                  alt="map.img"
                  className="E_Commerce_main_bottom_left_map_img"
                />
              </div>
              <div className="E_Commerce_main_bottom_left_total">
                <p className="E_Commerce_main_bottom_left_total_p">Total</p>
                <h4 className="E_Commerce_main_bottom_left_total_h4">$152K</h4>
                <div className="E_Commerce_main_bottom_left_list">
                  {cauntry.map((item, index) => {
                    return (
                      <div
                        className="E_Commerce_main_bottom_left_list_element"
                        key={index}
                      >
                        <div className="E_Commerce_main_bottom_left_list_element_flag">
                          <img
                            src={item.img}
                            alt="flag_img"
                            className="E_Commerce_main_bottom_left_list_element_flag_img"
                          />
                        </div>
                        <div className="E_Commerce_main_bottom_left_list_element_reng">
                          <h4 className="E_Commerce_main_bottom_left_list_element_CauntryName">
                            {item.name}
                          </h4>
                          <div className="E_Commerce_main_bottom_left_list_element_forst">
                            <div
                              className="E_Commerce_main_bottom_left_list_element_second"
                              style={{ width: item.percentage + "%" }}
                            ></div>
                          </div>
                        </div>

                        <b className="E_Commerce_main_bottom_left_list_element_percentage">
                          {item.percentage}%
                        </b>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="E_Commerce_main_bottom_rift box_shadow">
            <div className="E_Commerce_main_left_up_carts_header ">
              <h3 className="E_Commerce_main_left_up_carts_header_h E_Commerce_main_bottom_rift_header_h">
                Cost Breakdown
                <span className="E_Commerce_main_bottom_rift_header_span">
                  Based on selected period
                </span>
              </h3>
            </div>

            <PieChart
              series={[
                { innerRadius: 60, outerRadius: 100, data, arcLabel: "" },
              ]}
              height={220}
              {...settings}
            />
            <div className="E_Commerce_main_bottom_rift_list">
              <div className="E_Commerce_main_bottom_rift_list_header">
                <b className="E_Commerce_main_bottom_rift_list_header_b">
                  Top Channels
                </b>
                <b className="E_Commerce_main_bottom_rift_list_header_b">
                  Value
                </b>
              </div>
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
      </div>
    </div>
  );
};

export default E_Commerce;
