import { UsersListSearchComponent } from "./SearchComponent";
import ExportButton from "./ExportButton";
import { FilterComponent } from "./FilterComponent";
import FilterDateRangePicker from "./DateRangePicker";
import React from "react";

interface props {
  exportToExcel?: Function;
  exportAllExcel?: Function;
  sheetName?: string;
  addFilter?: boolean;
  rangePicker?: boolean;
  rangeWithTime?: boolean;
  placeHolder?: string;
  type?: string;
  filterComponent?: React.ReactNode;
  extraComponent?: React.ReactNode;
  dateVariant?: "white" | "light";
}

export const TableHeader = ({
  exportToExcel,
  exportAllExcel,
  sheetName,
  addFilter,
  rangePicker,
  rangeWithTime, 
  placeHolder,
  filterComponent,
  type,
  extraComponent,
  dateVariant,
}: props) => {
  return (
    <div className="card-header p-sm-6 p-2 border-0 pt-sm-6 pt-2 align-items-center">
      <div className="d-flex align-items-md-center align-items-start flex-md-row flex-column justify-content-start gap-md-5 gap-3 mb-3 mb-sm-0">
        <UsersListSearchComponent />
        {rangePicker && (
          <FilterDateRangePicker
            placeHolder={placeHolder}
            type={type}
            rangeWithTime={rangeWithTime ? rangeWithTime : false}
            variant={dateVariant || "light"}
          />
        )}
        {addFilter && (filterComponent || <FilterComponent />)}
      </div>
      <div className="d-flex gap-md-5 gap-3">
        {extraComponent && extraComponent}
        {exportAllExcel && (
          <ExportButton
            exportToExcel={exportAllExcel}
            sheetName={sheetName || ""}
            buttonText="Export All"
          />
        )}
        {exportToExcel && (
          <ExportButton
            exportToExcel={exportToExcel}
            sheetName={sheetName || ""}
          />
        )}
      </div>
    </div>
  );
};
