import { Field, Formik } from "formik";
import { Fragment, useEffect, useState } from "react";
import { getAllUserList } from "../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";
import Loader from "../../common/Loader";
import { useNavigate, useParams } from "react-router";
import { connect } from "react-redux";
import { KTSVG } from "@src/_metronic/helpers/components/KTSVG";
import { searchArr } from "@src/app/helpers/helperFunction";
import { useDebounce } from "@src/_metronic/helpers";

interface Props {
  users: any;
  getAllUserNames: Function;
  cancelFun: Function;
  callBack: Function;
  setField: any;
  loading: boolean;
  userById: any;
}

const AssignTemplateToUser = ({ users, getAllUserNames, cancelFun, callBack, loading, setField, userById }: Props) => {
  const [isAll, setIsAll] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const userIds = users?.data?.map((user: any) => user.applicationUserId);
  const params: any = useParams();
  const navigate = useNavigate();
  const [brandList, setBrandList] = useState(users?.data);
  const debouncedSearchTerm: any = useDebounce(searchValue, 450);

  useEffect(() => {
    getAllUserNames();
  }, []);

    useEffect(() => {
      const filteredList = searchArr(debouncedSearchTerm, users?.data , "value");
      setBrandList(filteredList);
    }, [debouncedSearchTerm, users]);

  const handleSelectAll = (e: any, setFieldValue: any) => {
    if (e.target.checked && userIds) {
      setFieldValue("checked", userIds);
    } else {
      setFieldValue("checked", []);
    }
  };

  const handleSubmit = async (values: any) => {
    setField("user", values.checked);
    cancelFun();
  };
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Assign User</div>
      </div>
      <Formik
        initialValues={{
          checked: userById,
        }}
        onSubmit={(values: any) => handleSubmit(values)}
      >
        {({ values, setFieldValue, isSubmitting }: any) => (
          setIsAll(values?.checked?.length === users?.data?.length),
          (
            // <Form>
            <div>
              {loading ? (
                <Loader />
              ) : (
                <>
                  <div className="mh-500px overflow-auto">
                    <label className={`cursor-pointer d-flex bg-light rounded p-5 m-5 mb-0`}>
                      <div className="d-flex align-items-center mb-0">
                        <span className="d-flex justify-content-end me-5">
                          <input
                            type="checkbox"
                            name="checkboxes"
                            value={""}
                            className="cursor-pointer"
                            onChange={(e: any) => handleSelectAll(e, setFieldValue)}
                            checked={isAll}
                          />
                        </span>
                        <span className="text-gray-800 text5 fw-bold text-break">Assign to all user</span>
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

                    <div role="group" className="card-body">
                      {brandList.map((user: any, index: number) => {
                        return (
                          <Fragment key={index}>
                            <label className={`cursor-pointer d-flex`}>
                              <div className="d-flex align-items-center mb-0">
                                <span className="d-flex justify-content-end me-5">
                                  <Field type="checkbox" name="checked" value={user.applicationUserId} className="cursor-pointer" />
                                </span>
                                <span className="text-gray-800 text5 fw-bold text-break">{user.value}</span>
                              </div>
                            </label>
                            {index !== users.data.length - 1 ? <div className="separator separator-dashed my-3"></div> : null}
                          </Fragment>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
              <div className="c-footer d-flex justify-content-end align-items-center gap-3 p-5 border-top">
                <button type="button" className={`btn btn-sm btn-light btn-active-light-primary`} onClick={() => cancelFun()} disabled={isSubmitting}>
                  Cancel
                </button>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => handleSubmit(values)}>
                  Confirm
                </button>
              </div>
            </div>
          )
          // </Form>
        )}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.assignFrameToUserReducer.loading,
    users: state.assignFrameToUserReducer.userList,
    error: state.assignFrameToUserReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllUserNames: () => dispatch(getAllUserList()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AssignTemplateToUser);
