import { KTSVG, useDebounce } from "@src/_metronic/helpers";
import { UsersListSearchComponent } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/SearchComponent";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import { searchArr, searchparam } from "@src/app/helpers/helperFunction";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { getAllUserList } from "@src/app/reducers/adminReducers/frameByUserId/framesByUserIdAction";
import {
  assignFrameToUser,
  downloadNFCFrameToUser,
  getFrameData,
  getNFCFrameData,
  getTemplateLayoutById,
} from "@src/app/reducers/socialReducers/template/templateAction";
import { Field, Form, Formik } from "formik";
import React, { Fragment, useEffect, useState } from "react";
import { connect } from "react-redux";

interface Props {
  loading: boolean;
  users: any;
  getAllUserNames: Function;
  cancelFun: Function;
  selectedFrame: Number[];
  frameDataById: any;
  isBlackAndWhite: boolean;
  assignFrame: Function;
  assignStatus: any;
  getFrames: Function;
  resetState: Function;
}

const UserFrame: React.FC<Props> = ({
  loading,
  users,
  getAllUserNames,
  cancelFun,
  selectedFrame,
  frameDataById,
  isBlackAndWhite,
  resetState,
  assignFrame,
  assignStatus,
  getFrames,
}) => {
  const { searchObj } = useSearchObj();
  const userIds = users?.data?.map((user: any) => user.applicationUserId);
  const [brandList, setBrandList] = useState(users?.data);
  const [searchValue, setSearchValue] = useState<string>("");
  const debouncedSearchTerm: any = useDebounce(searchValue, 450);

  useEffect(() => {
    getAllUserNames();
  }, []);

  const pdfDownload = (data: any) => {
    const blob = new Blob([data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nfc_frame.pdf";
    a.click();
    window.URL.revokeObjectURL(url);
  }

  useEffect(() => {
    const filteredList = searchArr(debouncedSearchTerm, users?.data, "value");
    setBrandList(filteredList);
  }, [debouncedSearchTerm, users]);

  const handleSubmit = (values: any) => {
    assignFrame(
      { ...values, users: values.isDefault ? userIds : values.checked },
      (data : any) => {
        cancelFun();
        resetState();
        getFrames(searchObj);
        pdfDownload(data);
      }
    );
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <div className="card-title">Select User</div>
        </div>
        <Formik
          initialValues={{
            frameId: selectedFrame,
            checked: frameDataById?.frameDAta?.data?.users || [],
            isDefault: frameDataById?.frameDAta?.data?.isDefault || false,
            isBlackAndWhite : isBlackAndWhite,
          }}
          enableReinitialize
          onSubmit={(values: any) => handleSubmit(values)}
        >
          {({ values }) => (
            <Form>
              <div>
                {loading ? (
                  <Loader />
                ) : (
                  <>
                    <div className="mh-500px overflow-auto">
                      {/* isDefault */}
                      <label
                        className={`cursor-pointer d-flex bg-light rounded p-5 m-5 mb-0 d-none`}
                      >
                        <div className="d-flex align-items-center mb-0">
                          <span className="d-flex justify-content-end me-5">
                            <Field
                              type="checkbox"
                              className="cursor-pointer"
                              name="isDefault"
                            />
                          </span>
                          <span className="text-gray-800 text5 fw-bold text-break">
                            Is Default
                          </span>
                        </div>
                      </label>

                      {/* searchbar */}
                      <div className="d-flex align-items-center position-relative m-5 mb-0">
                        <KTSVG
                          path="/media/icons/duotune/general/gen021.svg"
                          className="svg-icon-3 position-absolute ms-3"
                        />
                        <input
                          type="text"
                          id="kt_filter_search"
                          data-kt-inbox-listing-filter="search"
                          className="form-control form-control-solid w-100 ps-12 input-focus-border-line"
                          placeholder="Search..."
                          value={searchValue}
                          onChange={(e) => setSearchValue(e.target.value)}
                        />
                        {searchValue != "" && (
                          <span
                            onClick={() => setSearchValue("")}
                            className="btn btn-flush btn-active-color-primary position-absolute end-0 me-3"
                          >
                            <KTSVG
                              path="/media/icons/duotune/arrows/arr061.svg"
                              className="svg-icon-3"
                            />
                          </span>
                        )}
                      </div>

                      {/* brandlist */}
                      <div role="group" className="card-body">
                        {brandList?.map((user: any, index: number) => {
                          return (
                            <Fragment key={index}>
                              <label className={`cursor-pointer d-flex`}>
                                <div className="d-flex align-items-center mb-0">
                                  <span className="d-flex justify-content-end me-5">
                                    <Field
                                      type="checkbox"
                                      name="checked"
                                      value={user.applicationUserId}
                                      className="cursor-pointer"
                                      disabled={values.isDefault}
                                    />
                                  </span>
                                  <span
                                    className={`text5 fw-bold text-break ${
                                      values.isDefault
                                        ? "text-muted"
                                        : "text-gray-800"
                                    }`}
                                  >
                                    {user.value}
                                  </span>
                                </div>
                              </label>
                              {index !== brandList.length - 1 ? (
                                <div className="separator separator-dashed my-3"></div>
                              ) : null}
                            </Fragment>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
                <div className="c-footer d-flex justify-content-end align-items-center gap-3 p-5 border-top">
                  <button
                    type="button"
                    className={`btn btn-sm btn-light btn-active-light-primary`}
                    onClick={() => cancelFun()}
                    disabled={assignStatus.loading}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-sm btn-primary" disabled={assignStatus.loading}>
                    {assignStatus.loading ? <>{PLEASE_WAIT}</> : "Download"}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.assignFrameToUserReducer.loading,
    users: state.assignFrameToUserReducer.userList,
    frameDataById: state.getFrameDatabyIdReducer,
    assignStatus: state.NFCCardDownloadDataReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllUserNames: () => dispatch(getAllUserList()),
    getFrames: (searchObj: searchparam) => dispatch(getNFCFrameData(searchObj)),
    assignFrame: (data: any, callBack: Function) =>
      dispatch(downloadNFCFrameToUser(data, callBack)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UserFrame);
