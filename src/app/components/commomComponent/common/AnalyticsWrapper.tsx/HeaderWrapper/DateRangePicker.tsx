import moment from "moment";
import { useEffect, useRef, useState } from "react";
import "daterangepicker/daterangepicker.css";
import DateRangePicker from "daterangepicker";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { KTSVG } from "@src/_metronic/helpers";

interface props {
  rangeWithTime: boolean;
  placeHolder?: string;
  type?: string | null;
  futureDate?: boolean;
  variant?: "white" | "light";
}

export default function FilterDateRangePicker({
  rangeWithTime,
  type,
  placeHolder = "Select Date Range",
  futureDate = true,
  variant = "white",
}: props) {
  const datePickerRef: any = useRef<HTMLInputElement>(null);
  const { setSearchParams, searchParams, searchObj } = useSearchObj();
  const StartDate = type ? `${type}StartDate` : 'StartDate';
  const EndDate = type ? `${type}EndDate` : 'EndDate';
  const [showClear, setShowClear] = useState<boolean>(false);
  const [dateRangeValue, setDateRangeValue] = useState<string>(
    `${searchObj[StartDate]} - ${searchObj[EndDate]}` || ""
  );
  const dateFormat = rangeWithTime ? "DD-MM-YYYY HH:mm:ss" : "DD-MM-YYYY";
  const isLight = variant === "light";

  useEffect(() => {
    const datePickr: any = new DateRangePicker(
      datePickerRef.current,
      { 
        ranges: {
          Today: [moment(), moment()],
          Yesterday: [
            moment().subtract(1, "days"),
            moment().subtract(1, "days"),
          ],
          "This Week": [
            moment().startOf("isoWeek").toDate(),
            moment().endOf("isoWeek").toDate(),
          ],
          "Last Week": [
            moment().subtract(1, "week").startOf("isoWeek").toDate(),
            moment().subtract(1, "week").endOf("isoWeek").toDate(),
          ],
          "This Month": [moment().startOf("month"), moment().endOf("month")],
          "Last Month": [
            moment().subtract(1, "month").startOf("month"),
            moment().subtract(1, "month").endOf("month"),
          ],
        },
        startDate: searchObj?.StartDate || moment().subtract(2, "days"),
        endDate: searchObj?.EndDate || moment().subtract(2, "days"),
        autoUpdateInput: false,
        locale: {
          format: "DD/MM/YYYY",
        },
        maxDate: futureDate ? undefined : new Date(),
      },
      function (start: any, end: any) {
        setDateRangeValue(
          `${start?.format(dateFormat)} - ${end?.format(dateFormat)}`
        );
        setShowClear(true);
        setSearchParams({
          ...searchObj,
          PageNumber: "1",
          [StartDate]: `${start?.format(dateFormat)}`,
          [EndDate]: `${end?.format(dateFormat)}`,
        });
      }
    );

    return () => {
      datePickr.remove();
    };
  }, [searchParams]); 

  useEffect(() => {
    if (searchParams.get(`${StartDate}`)) {
      setShowClear(true);
    } else {
      setDateRangeValue("");
      setShowClear(false);
    }
  }, [searchObj]);

  const clearDateRange = () => {
    // const { StartDate,EndDate,...ac } = searchObj;
    const {  [StartDate]: _, [EndDate]: __,...ac } = searchObj;
    setSearchParams({
      ...ac,
      PageNumber: "1",
    });
    setDateRangeValue("");
    setShowClear(false);
  };

  return (
    <div
      className={`d-flex flex-center form-control border-0 p-0 ${
        isLight ? "bg-light" : "form-control-white"
      }`}
      style={isLight ? { backgroundColor: "var(--kt-light)" } : undefined}
    >
      <input
        type="text"
        className={`form-control pe-0 border-0 ${
          isLight ? "bg-light" : "form-control-white"
        }`}
        placeholder={placeHolder}
        value={dateRangeValue}
        ref={datePickerRef}
        readOnly
      />
      {showClear ? (
        <button
          className={`btn btn-sm btn-icon h-100 range-close-btn p-0 pe-4 ${
            isLight ? "btn-bg-light" : "btn-bg-white"
          }`}
          onClick={()=>clearDateRange()}
        >
          <KTSVG
            path="/media/icons/duotune/arrows/arr061.svg"
            className="svg-icon-2x"
          />
        </button>
      ) : null}
    </div>
  );
}
