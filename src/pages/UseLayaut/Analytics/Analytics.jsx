import {
  ChartContainer,
  LinePlot,
  AreaPlot,
  lineElementClasses,
  markElementClasses,
} from "@mui/x-charts";
import { PieChart } from "@mui/x-charts/PieChart";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import { GoLinkExternal } from "react-icons/go";
import { FaArrowDown } from "react-icons/fa";
import { MdErrorOutline } from "react-icons/md";
import { CgMathPlus } from "react-icons/cg";
import UnitedStates from "../../../assets/Analytics/UnitedStates.png";
import UnitedKingdom from "../../../assets/Analytics/UnitedKingdom.png";
import Russia from "../../../assets/Analytics/Russia.png";
import Canada from "../../../assets/Analytics/Canada.png";
import Germany from "../../../assets/Analytics/Germany.png";
import Spain from "../../../assets/Analytics/Spain.png";
import "./Analytics.css";
import { FaArrowRight } from "react-icons/fa";

function createData(img, name, calories, fat) {
  return { img, name, calories, fat };
}

function createDataB(name, Visitors, calories, fat) {
  return { name, Visitors, calories, fat };
}

const rowsB = [
  createDataB("/", 95.847, 8.584, 16),
  createDataB("/auth/login", 648, 8.584, 5),
  createDataB("/dashboard", 85.406, 568, 2),
  createDataB("/blog/top-5-react-frameworks", 75.05, 12.322, 12),
  createDataB("/blog/understand-programming-principles", 68.003, 11.645, 10),
  createDataB("/blog/design-patterns", 49.51, 10.259, 8),
];

const rows = [
  createData(UnitedStates, "United States", 31.2, 40),
  createData(UnitedKingdom, "United Kingdom", 12.7, 47),
  createData(Russia, "Russia", 10.36, 65),
  createData(Canada, "Canada", 5.749, 23),
  createData(Germany, "Germany", 2.932, 45),
  createData(Spain, "Spain", 200, 56),
];

const data = [
  { label: "Linkedin", value: 300, color: "#6366F1" },
  { label: "Facebook", value: 300, color: "#F79009" },
  { label: "Instagram", value: 600, color: "#06AED4" },
];

const settings = {
  margin: { right: 5 },
  width: 200,
  height: 200,
  // hideLegend: true,
};

const Analytics = () => {
  const pData_1 = [
    0, 5000, 1500, 3908, 4800, 3800, 4300, 5000, 2400, 1398, 1800, 3908, 4800,
    0,
  ];

    const pData_2 = [
    0, 5000, 1000, 3908, 4800, 3800, 4300, 7000, 2400, 1398, 7000, 3508, 3800,
    0,
  ];

    const pData_3 = [
    0, 3000, 1000, 5908, 4800, 3800, 4300, 4500, 2400, 1398, 5800, 3908, 4800,
    0,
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
  ];

  const BarAPI = [300, 230, 400, 500, 235, 320, 480];

  return (
    <div className="analytics">

      <div className="analytics_bottom_header">
        <h2 className="analytics_bottom_header_h">Analytics</h2>
        <button className="analytics_bottom_header_button">
          <CgMathPlus className="E_Commerce_header_refresh" /> New Dashboard
        </button>
      </div>

      <div className="analytics_graph">
        <div className="analytics_graph_1 border">
          <div className="analytics_graph_1_up">
            <div className="analytics_graph_1_text">
              <p className="analytics_graph_1_text_p">Impressions</p>
              <h3 className="analytics_graph_1_text_h3">36,6K</h3>
            </div>
            <div className="analytics_graph_1_line">
              <ChartContainer
                className="LineChat"
                width={250}
                height={100}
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
                    fill: "url(#shadowGradient)", // ✅ Gradient soya
                  },
                }}
                disableAxisListener
              >
                <defs>
                  <linearGradient
                    id="shadowGradient"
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
          </div>
          <b className="analytics_graph_1_text_b">
            See sources <FaArrowRight />
          </b>
        </div>
        <div className="analytics_graph_1 border">
          <div className="analytics_graph_1_up">
            <div className="analytics_graph_1_text">
              <p className="analytics_graph_1_text_p">Engagements</p>
              <h3 className="analytics_graph_1_text_h3">36,6K</h3>
            </div>
            <div className="analytics_graph_1_line">
              <ChartContainer
                className="LineChat"
                width={250}
                height={100}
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
                    fill: "url(#shadowGradient)", // ✅ Gradient soya
                  },
                }}
                disableAxisListener
              >
                <defs>
                  <linearGradient
                    id="shadowGradient"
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
          </div>
          <b className="analytics_graph_1_text_b">
            See sources <FaArrowRight />
          </b>
        </div>
        <div className="analytics_graph_1 border">
          <div className="analytics_graph_1_up">
            <div className="analytics_graph_1_text">
              <p className="analytics_graph_1_text_p">Spent</p>
              <h3 className="analytics_graph_1_text_h3">$41.2K</h3>
            </div>
            <div className="analytics_graph_1_line">
              <ChartContainer
                className="LineChat"
                width={250}
                height={100}
                series={[
                  {
                    type: "line",
                    data: pData_3,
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
                    fill: "url(#shadowGradient)", // ✅ Gradient soya
                  },
                }}
                disableAxisListener
              >
                <defs>
                  <linearGradient
                    id="shadowGradient"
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
          </div>
          <b className="analytics_graph_1_text_b">
            See sources <FaArrowRight />
          </b>
        </div>
        <div className="analytics_graph_2 analytics_graph_4  border">
          <h3 className="analytics_graph_2_h3">Traffic Sources</h3>
          <div className="analytics_graph_2_table">
            <hr className="analytics_graph_2_hr" />
            {BarAPI.map((item, index) => {
              return (
                <div key={index} className="analytics_graph_2_svecha">
                  <div className="analytics_graph_2_svecha_border">
                    <div
                      className="analytics_graph_2_grin"
                      style={{
                        width: `${item}px`,
                        height: "50px",
                        backgroundColor: "#6366F1",
                      }}
                    ></div>
                  </div>
                  <hr className="analytics_graph_2_hr" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="analytics_graph_3 border">
          <div className="analytics_graph_5_header">
            <h3 className="analytics_graph_5_header_h3">Visits by Country</h3>{" "}
            <MdErrorOutline className="analytics_graph_5_header_icon" />
          </div>
          <TableContainer
            component={Paper}
            sx={{
              boxShadow: "none", // MUI Paper soya effekti
              border: "none", // tashqi border
              borderRadius: "0",
            }}
          >
            <Table
              sx={{
                borderCollapse: "collapse",
                "& td, & th": {
                  borderBottom: "1px solid #e0e0e0", // faqat pastki chiziqlar qolsin
                },
              }}
              aria-label="simple table"
            >
              <TableHead
                sx={{
                  backgroundColor: "#F8F9FA",
                  fontSize: "12px",
                  fontWeight: "900",
                }}
              >
                <TableRow>
                  <TableCell>Country</TableCell>
                  <TableCell align="right">
                    Value <FaArrowDown />
                  </TableCell>
                  <TableCell align="right">SEO</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.name}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      <img src={row.img} alt="UnitedStates" className='analytics_graph_flag_img' /> {row.name}
                    </TableCell>
                    <TableCell align="right">{row.calories}</TableCell>
                    <TableCell align="right">{row.fat}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <b className="analytics_graph_1_text_b">
            See sources <FaArrowRight />
          </b>
        </div>

        <div className="analytics_graph_2 border">
          <div className="analytics_graph_5_header">
            <h3 className="analytics_graph_5_header_h3">Most Visited Pages</h3>
            <MdErrorOutline className="analytics_graph_5_header_icon" />
          </div>
          <TableContainer
            component={Paper}
            sx={{
              boxShadow: "none", // MUI Paper soya effekti
              border: "none", // tashqi border
              borderRadius: "0",
            }}
          >
            <Table
              sx={{
                borderCollapse: "collapse",
                "& td, & th": {
                  borderBottom: "1px solid #e0e0e0", // faqat pastki chiziqlar qolsin
                },
              }}
              aria-label="simple table"
            >
              <TableHead
                sx={{
                  backgroundColor: "#F8F9FA",
                  fontSize: "12px",
                  fontWeight: "900",
                }}
              >
                <TableRow>
                  <TableCell>Page Name</TableCell>
                  <TableCell align="right">Visitors</TableCell>
                  <TableCell align="right">Unique page visits</TableCell>
                  <TableCell align="right">Bounce rate</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rowsB.map((rowB) => (
                  <TableRow
                    key={rowB.name}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      <GoLinkExternal className="analitics_7_bar_icon" />{" "}
                      {rowB.name}
                    </TableCell>
                    <TableCell align="right">{rowB.Visitors}</TableCell>
                    <TableCell align="right">{rowB.calories}</TableCell>
                    <TableCell align="right">{rowB.fat}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        <div className="analytics_graph_3 border">
          <div className="analytics_graph_5_header">
            <h3 className="analytics_graph_5_header_h3">
              Social Media Sources
            </h3>{" "}
            <MdErrorOutline className="analytics_graph_5_header_icon" />
          </div>
          <PieChart
            series={[{ innerRadius: 60, outerRadius: 100, data, arcLabel: "" }]}
            slotProps={{
              legend: {
                direction: "row", // pastga joylashadi
                position: { vertical: "bottom", horizontal: "middle" },
                padding: 10,
              },
            }}
            height={300}
            {...settings}
          />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
