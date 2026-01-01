import { useRef, useState } from "react";
import {
  convert,
  getTime,
  useOutsideAlerter,
} from "@src/app/helpers/helperFunction";
import { useWindowSize } from "@src/_helpers/useWindowSize";
import { postOptions } from "@src/app/helpers/globalVariables";
import Flatpickr from "./Flatpickr";
import moment from "moment";
import { FormikProps, useFormikContext } from "formik";

type IAccounts = {
  socialPlatformId: number;
  firstName?: string;
  lastName?: string;
  pageName?: string;
  userName?: string;
};
interface valuesProp {
  Id: number;
  CustomImage: string;
  Caption: string;
  Title: string;
  TemplateId: number;
  HashTags: never[];
  FrameId: string;
  UserId?: string;
  Platform: IAccounts[];
  CategoryId: string;
  SubCategoryId: string;
  tempTag: string;
  postMode: string | number;
  scheduleDate: string | Date | null;
}

function PostTime() {
  const { isMobile } = useWindowSize();
  const wrapperRef = useRef(null);
  const dateRef = useRef(null);

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showCalender, setShowCalender] = useState(false);
  const [postMode, setPostMode] = useState<any>(postOptions[0]);
  const [date, setDate] = useState(null);
  const [defaultDate, setDefaultDate] = useState(new Date());

  useOutsideAlerter(wrapperRef, datePickerOpen, () => {
    setShowCalender(false);
    setShowPopup(false);
  });

  const { setFieldValue, values }: FormikProps<valuesProp> = useFormikContext();

  return (
    <div className="btn-group post-option-dd-trigger">
      <button
        type="submit"
        className={`btn btn-primary ${isMobile && "btn-sm"}`}
        disabled={postMode.id === 102 && !values.scheduleDate}
      >
        {postMode?.display}
      </button>
      <button
        type="button"
        className={`btn add-post-btn ${
          isMobile && "btn-sm"
        } dropdown-toggle dropdown-toggle-split`}
        id="dropdownMenuReference"
        onClick={() => {
          setShowPopup(true);
          setShowCalender(false);
        }}
      >
        <span className="sr-only"></span>
      </button>

      <div
        className={`post-option-dropdown dropdown-menu dropdown-menu-lg ${
          showPopup ? "show" : ""
        }`}
        aria-labelledby="dropdownMenuReference"
      >
        <div ref={wrapperRef} data-kt-menu="true" className="">
          {!showCalender ? (
            postOptions.map((mode: any, index: any) => {
              if (mode.id == "103") {
                return;
              }

              return (
                <div
                  key={index}
                  className={`cursor-pointer menu-item d-flex flex-column px-5 py-2 ${
                    mode.id === postMode?.id ? "bg-light" : "bg-hover-light"
                  }`}
                  onClick={() => {
                    setPostMode({
                      ...mode,
                      dateTime: postMode.dateTime,
                    });

                    if (mode.id === 102) {
                      setShowCalender(true);
                    } else {
                      setShowPopup(false);
                    }
                  }}
                >
                  <a
                    className={`${
                      mode.id === 102 ? "menu-link" : ""
                    } text-dark p-0 fs-5 fw-bold`}
                  >
                    {mode.title}
                  </a>

                  <div
                    className={`fs-7 fw-semibold ${
                      mode.id === 102 && values.scheduleDate
                        ? "text-primary"
                        : "text-gray-500"
                    }`}
                  >
                    {mode.id === 102 && values.scheduleDate
                      ? `Post at ${moment(date)?.format("DD/MM/YYYY hh:mm A")}`
                      : mode.subTitle}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="d-flex flex-column p-5">
              <div ref={dateRef}>
                <Flatpickr
                  onChange={(date: any) => {
                    setDate(date);
                    setDefaultDate(date);
                  }}
                  setDateClose={setDatePickerOpen}
                  defaultDate={defaultDate}
                />
              </div>

              <div className="d-flex gap-5 justify-content-end mt-5">
                <button
                  type="button"
                  className="btn btn-sm text-muted text-hover-dark fs-5 pb-0"
                  onClick={() => {
                    setShowCalender(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm text-hover-info fs-5 pb-0"
                  onClick={() => {
                    setFieldValue(
                      "scheduleDate",
                      `${convert(`${date}`)}T${getTime(date)}`
                    );
                    setFieldValue("postMode", postMode.id);
                    setShowCalender(false);
                    setShowPopup(false);
                  }}
                  disabled={!date}
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PostTime;
