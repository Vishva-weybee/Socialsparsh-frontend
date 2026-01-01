import React, { useEffect, useState } from "react";
import MultiSelect from "../../../../helpers/CustomSelect";
import { getActiveSubCategory } from "../../../../reducers/socialReducers/template/templateAction";
import { Field, Formik } from "formik";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../../hooks/hook";
import {
  getUserMapCategory,
  getUserSubcategory,
  mapUserCategory,
} from "../../../../services/admin/user";
import { customizeShowToastMessageSuccess } from "../../../../helpers/helperFunction";
import { showToastSuccessMessage } from "../../card/helper";

type Props = {
  id?: string;
};

export default function CategoryMapping({ id }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [subcategory, setSubcategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSubCategory, setActiveSubCategory] = useState([]);
  // const dispatch = useAppDispatch();
  // const { activeSubCategory, loading } = useSelector(
  //   (state: any) => state.getActiveSubCategoryReducer
  // );

  useEffect(() => {
    getUserSubcategory()
      .then((res) => {
        setActiveSubCategory(res.data.data);
      })
      .finally(() => {
        setLoading(false);
        getUserMapCategory(id).then((res) => {
          setSubcategory(res.data.data.subCategory);
        });
      });
    // dispatch(getActiveSubCategory());
  }, []);

  return (
    <Formik
      enableReinitialize
      initialValues={{ subCategory: subcategory }}
      onSubmit={async (values: any) => {
        setSubmitting(true);
        mapUserCategory(id, values.subCategory).then((res) => {
          if (res.data.success) {
            showToastSuccessMessage("User details updated");
          }
          setSubmitting(false);
        });
      }}
    >
      {({ errors, touched, handleSubmit, setFieldValue, values }) => {
        return (
          <form onSubmit={handleSubmit}>
            <div className="container-xxl">
              <div className="card mb-5 mb-xl-10" id="kt_profile_details_view">
                <div className="card-header">
                  <div className="card-title m-0">
                    <h3 className="fw-bold m-0">Assign Category</h3>
                  </div>
                </div>

                <div className="card-body p-9">
                  {/* Sub category */}
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Category
                    </label>
                    {!loading && (
                      <div className="col-lg-8 fv-row">
                        <Field
                          name="subCategory"
                          id="subCategory"
                          placeholder={"Select Category"}
                          className={`w-100 p-4 rounded-3 bg-gray-100 input-focus-border-line ${
                            touched.subCategory && errors.subCategory
                              ? "is-invalid inValidBorder"
                              : "border-0"
                          }`}
                          isMulti={true}
                          component={MultiSelect}
                          options={
                            activeSubCategory?.length > 0 &&
                            activeSubCategory?.map((subcategoryInfo: any) => ({
                              value: subcategoryInfo.id,
                              label: subcategoryInfo.name,
                            }))
                          }
                          onChange={(selectedOptions: any) => {
                            setFieldValue(
                              "subCategory",
                              selectedOptions.length
                                ? selectedOptions.map((item: any) => item.value)
                                : []
                            );
                          }}
                        />
                        {/* {touched.subCategory &&
                  errors.subCategory && (
                    <div className="fv-plugins-message-container">
                      <div className="fv-help-block">
                        <span role="alert">
                          <>{errors.subCategory}</>
                        </span>
                      </div>
                    </div>
                  )} */}
                      </div>
                    )}
                  </div>
                </div>
                <div className="card-footer d-flex justify-content-end py-6 px-9">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    id="kt_account_profile_details_submit"
                  >
                    {submitting ? "Saving Changes" : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        );
      }}
    </Formik>
  );
}
