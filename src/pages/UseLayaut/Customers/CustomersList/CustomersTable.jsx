import { useNavigate } from "react-router-dom"; // 🔥 Qo‘shamiz
import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";
import { TbPencil } from "react-icons/tb";
import { TfiArrowRight } from "react-icons/tfi";

import U1 from "../../../../assets/Customers/CustomersList/U1.png";
import U2 from "../../../../assets/Customers/CustomersList/U2.png";
import U3 from "../../../../assets/Customers/CustomersList/U3.png";
import U4 from "../../../../assets/Customers/CustomersList/U4.png";
import U5 from "../../../../assets/Customers/CustomersList/U5.png";

// --- Sample data ---
function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U1 },
    "Cleveland, Ohio, USA",
    3,
    300,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U2 },
    "Atlanta, Georgia, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U3 },
    "North Canton, Ohio, USA ",
    6,
    5600,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U4 },
    "Madrid, Madrid, Spain",
    1,
    500,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
  createData(
    { titl: "Carson Darrin", gMail: "carson.darrin@devias.io", img: U5 },
    "San Diego, California, USA",
    0,
    0,
    <TbPencil className="CustomersTablePen" />
  ),
];

// --- Table head cells ---
const headCells = [
  { id: "name", numeric: false, disablePadding: true, label: "NAME" },
  { id: "calories", numeric: true, disablePadding: false, label: "LOCATION" },
  { id: "fat", numeric: true, disablePadding: false, label: "ORDERS" },
  { id: "carbs", numeric: true, disablePadding: false, label: "SPENT" },
  { id: "protein", numeric: true, disablePadding: false, label: "ACTIONS" },
];

function EnhancedTableHead(props) {
  const { onSelectAllClick, numSelected, rowCount } = props;

  return (
    <TableHead>
      <TableRow sx={{ backgroundColor: "#F8F9FA" }}>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
          />
        </TableCell>
        {headCells.map((headCell, index) => (
          <TableCell
            key={headCell.id}
            align={index === headCells.length - 1 ? "right" : "left"}
            padding={headCell.disablePadding ? "none" : "normal"}
            sx={{ backgroundColor: "#F8F9FA", fontWeight: "bold" }}
          >
            {headCell.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  rowCount: PropTypes.number.isRequired,
};

export default function CustomersTable() {
  const navigate = useNavigate(); // 🔥 Qo‘shamiz
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  // 🔥 navigate qilish uchun yangi funksiya
  const handleRowClick = (index) => {
    navigate(`/Customers/Details/${index}`);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.name);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }

    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const isSelected = (name) => selected.indexOf(name) !== -1;

  return (
    <Box sx={{ width: "100%" }}>
      <Paper sx={{ width: "100%", mb: 2, boxShadow: "none" }}>
        <TableContainer>
          <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
            <EnhancedTableHead
              numSelected={selected.length}
              onSelectAllClick={handleSelectAllClick}
              rowCount={rows.length}
            />
            <TableBody>
              {rows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => {
                  const isItemSelected = isSelected(row.name);
                  const labelId = `enhanced-table-checkbox-${index}`;
                  const rowIndex = page * rowsPerPage + index; // 🔥 Global index
                  return (
                    <TableRow
                     onClick={() => handleRowClick(rowIndex)} // 🔥 Bosilganda navigate
                      // onClick={(event) => handleClick(event, row.name)}
                      role="checkbox"
                      aria-checked={isItemSelected}
                      tabIndex={-1}
                      key={row.name.titl + index}
                      selected={isItemSelected}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox color="primary" checked={isItemSelected} />
                      </TableCell>
                      <TableCell
                        component="th"
                        id={labelId}
                        scope="row"
                        padding="none"
                        align="left"
                      >
                        <div className="userImg">
                          <img
                            src={row.name.img}
                            alt="userImg"
                            className="circl"
                          />
                          <b className="CustomersTableB">
                            {row.name.titl}
                            <span className="CustomersTableSpan">
                              {row.name.gMail}
                            </span>
                          </b>
                        </div>
                      </TableCell>
                      <TableCell align="left">{row.calories}</TableCell>
                      <TableCell align="left">{row.fat}</TableCell>
                      <TableCell align="left">
                        $
                        {row.carbs.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </TableCell>
                      {/* 🔽 Oxirgi ustun o‘ngga tekislangan */}
                      <TableCell align="right">
                        <div className="NavigateUser">
                          {row.protein}
                          <TfiArrowRight className="CustomersTableArr" />
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
}
