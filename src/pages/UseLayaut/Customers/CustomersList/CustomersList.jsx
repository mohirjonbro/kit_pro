import "./CustomersList.css";
import CustomersTable from "./CustomersTable";
import { LuSearch } from "react-icons/lu";
import { CgMathPlus } from "react-icons/cg";
import { CiImport, CiExport } from "react-icons/ci";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Tabs,
  Tab,
  Box,
} from "@mui/material";
import * as React from "react";
import PropTypes from "prop-types";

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
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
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

const CustomersList = () => {
  // Tabs uchun state
  const [tabValue, setTabValue] = React.useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Sort uchun state
  const [sortValue, setSortValue] = React.useState("last_new");
  const handleSortChange = (event) => {
    setSortValue(event.target.value);
  };

  return (
    <div className="CustomersList">
      {/* Header */}
      <div className="CustomersList_header">
        <div className="CustomersList_header_titl">
          <h2 className="CustomersList_header_h2">Customers</h2>
          <div className="CustomersList_header_titl_buttons">
            <button type="button" className="CustomersList_header_Import">
              <CiImport className="CustomersList_header_Import_icon" /> Import
            </button>
            <button type="button" className="CustomersList_header_Import">
              <CiExport className="CustomersList_header_Import_icon" /> Export
            </button>
          </div>
        </div>
        <button type="button" className="CustomersList_header_button">
          <CgMathPlus className="E_Commerce_header_refresh" /> Add
        </button>
      </div>

      {/* Tabs */}
      <div className="CustomersList_main box_shadow">
        <Box sx={{ width: "100%" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="customer tabs"
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "#555",
                },
                "& .Mui-selected": {
                  color: "#1976d2",
                },
                "& .MuiTabs-indicator": {
                  backgroundColor: "#1976d2",
                },
              }}
            >
              <Tab label="All" {...a11yProps(0)} />
              <Tab label="Accepts Marketing" {...a11yProps(1)} />
              <Tab label="Prospect" {...a11yProps(2)} />
              <Tab label="Returning" {...a11yProps(3)} />
            </Tabs>
          </Box>

          {/* Panel Content */}
          <CustomTabPanel value={tabValue} index={0}>
            <div className="CustomersList_content">
              <div className="CustomersList_main_up">
                {/* Search */}
                <div className="CustomersList_main_search_wrapper">
                  <LuSearch className="CustomersList_main_search_icon" />
                  <input
                    type="search"
                    placeholder="Search customers"
                    className="CustomersList_main_search"
                  />
                </div>

                {/* Sort */}
                <div className="CustomersList_main_sort">
                  <FormControl
                    variant="outlined"
                    size="small"
                    sx={{
                      minWidth: 220,
                      backgroundColor: "transparent",
                      borderRadius: 2,
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": { border: "none" },
                        "&:hover fieldset": { border: "none" },
                        "&.Mui-focused fieldset": { border: "none" },
                      },
                      "& .MuiOutlinedInput-notchedOutline legend": {
                        display: "none",
                      },
                      "& .MuiInputLabel-root": {
                        color: "#6B7280", // 🔥 Asosiy label rangi
                      },
                      "& .MuiInputLabel-root.Mui-focused": {
                        color: "#6B7280", // 🔥 Fokusda ham shu rang
                      },
                    }}
                  >
                    <InputLabel>Sort By</InputLabel>
                    <Select
                      value={sortValue}
                      onChange={handleSortChange}
                      label="Sort By"
                      sx={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#111827",
                        "& .MuiSelect-select": {
                          padding: "8px 14px",
                        },
                      }}
                    >
                      <MenuItem value="last_new">Last update (newest)</MenuItem>
                      <MenuItem value="last_old">Last update (oldest)</MenuItem>
                      <MenuItem value="az">Name (A–Z)</MenuItem>
                      <MenuItem value="za">Name (Z–A)</MenuItem>
                      <MenuItem value="recent">Recently added</MenuItem>
                    </Select>
                  </FormControl>
                </div>
              </div>
              <CustomersTable />
            </div>
          </CustomTabPanel>

          <CustomTabPanel value={tabValue} index={1}>
            <div className="CustomersList_content">
              <h3>Item Two Content</h3>
            </div>
          </CustomTabPanel>
          <CustomTabPanel value={tabValue} index={2}>
            <div className="CustomersList_content">
              <h3>Item Three Content</h3>
            </div>
          </CustomTabPanel>
          <CustomTabPanel value={tabValue} index={3}>
            <div className="CustomersList_content">
              <h3>Item Four Content</h3>
            </div>
          </CustomTabPanel>
        </Box>
      </div>
    </div>
  );
};

export default CustomersList;
