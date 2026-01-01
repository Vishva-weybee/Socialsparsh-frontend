import { Field, Formik } from "formik";
import { Fragment, useEffect, useState } from "react";
import Loader from "../../common/Loader";
import { PLEASE_WAIT } from "../../../../helpers/GlobalConstants";
import { connect } from "react-redux";
import { getActiveSubCategory } from "../../../../reducers/socialReducers/template/templateAction";

interface Props {
  category: any;
  getAllCategory: Function;
  cancelFun: Function;
  callBack: Function;
  loading: boolean;
  setField: any;
  catById: any;
}

const AssignTemplateToCategory = ({ category, getAllCategory, cancelFun, callBack, loading, setField, catById }: Props) => {
  const [isAll, setIsAll] = useState<boolean>(false);
  const catIds = category?.data?.map((cat: any) => cat.id);

  useEffect(() => {
    getAllCategory();
  }, []);

  const handleSelectAll = (e: any, setFieldValue: any) => {
    if (e.target.checked && catIds) {
      setFieldValue("checked", catIds);
    } else {
      setFieldValue("checked", []);
    }
  };

  const handleSubmit = async (values: any) => {
    setField("category", values.checked);
    cancelFun();
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Assign Category</div>
      </div>
      <Formik
        initialValues={{
          checked: catById?.map((cat: any) => {
            return `${cat}`;
          }),
        }}
        onSubmit={(values: any) => handleSubmit(values)}
      >
        {({ values, setFieldValue, isSubmitting }: any) => (
          setIsAll(values?.checked?.length === category?.data?.length),
          (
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
                        <span className="text-gray-800 text5 fw-bold text-break">Assign to all Category</span>
                      </div>
                    </label>
                    <div role="group" className="card-body">
                      {category?.data?.map((cat: any, index: number) => {
                        return (
                          <Fragment key={index}>
                            <label className={`cursor-pointer d-flex`}>
                              <div className="d-flex align-items-center mb-0">
                                <span className="d-flex justify-content-end me-5">
                                  <Field type="checkbox" name="checked" value={`${cat.id}`} className="cursor-pointer" />
                                </span>
                                <span className="text-gray-800 text5 fw-bold text-break">{cat.name}</span>
                              </div>
                            </label>
                            {index !== category.data.length - 1 ? <div className="separator separator-dashed my-3"></div> : null}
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
                  {isSubmitting ? <>{PLEASE_WAIT}</> : "Confirm"}
                </button>
              </div>
            </div>
          )
        )}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    category: state.getActiveSubCategoryReducer.activeSubCategory,
    loading: state.getActiveSubCategoryReducer.loading,
    error: state.getActiveSubCategoryReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllCategory: () => dispatch(getActiveSubCategory()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AssignTemplateToCategory);
