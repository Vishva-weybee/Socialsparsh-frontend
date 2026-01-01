import { connect } from "react-redux";
import { getAllUserList } from "../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";
import { Fragment, useEffect, useState } from "react";
import Loader from "../../../commomComponent/common/Loader";
import { Field, Form, Formik } from "formik";
import {
  postFrameLayout,
  postFrameLayoutAndImage,
} from "../../../../reducers/socialReducers/template/templateAction";
import {
  customizeShowToastMessageSuccess,
  getFormData,
} from "../../../../helpers/helperFunction";
import { useNavigate, useParams } from "react-router-dom";
import { PLEASE_WAIT } from "../../../../helpers/GlobalConstants";
import { SOCIAL_TEMPLATE_FRAMES } from "../../../../helpers/RoutesConstant";
import { adminRelativePath } from "../../../../helpers/relativePath";
import { frameInputField } from "./frameHelper";

interface Props {
  loading: boolean;
  users: any;
  getAllUserNames: Function;
  cancelFun: Function;
  frameDataById: any;
  isDefault: boolean;
  postFrame: Function;
  values?: any;
  updateFrameLayout: Function;
  divRef: any;
  imgRef: any;
}

const AssignFrameToUser: React.FC<Props> = ({
  loading,
  users,
  getAllUserNames,
  cancelFun,
  isDefault,
  frameDataById,
  postFrame,
  values,
  updateFrameLayout,
  divRef,
  imgRef,
}) => {
  const [isAll, setIsAll] = useState<boolean>(false);
  const userIds = users?.data?.map((user: any) => user.applicationUserId);
  const params: any = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getAllUserNames();
  }, []);

  const setXForPostData = (
    hx: any,
    x: any,
    isImage: boolean,
    fontfamily: string,
    size: any,
    align: "Left" | "Right" | "Center" = "Left",
    fieldName: string
  ) => {
    let text = fieldName;
    let font = size + "px " + fontfamily;
    // Create a canvas element
    let canvas = document.createElement("canvas");
    // Get the canvas 2D context
    let context: any = canvas.getContext("2d");
    // Set the font
    context.font = font;
    let fieldWidth = context.measureText(text).width - 10;

    const divWidth = divRef.current.getBoundingClientRect().width;
    let imgWidth;

    if (align === "Left") {
      return x;
    } else if (align === "Right") {
      // totalWidth of frame - hx (the one which displays in form)
      return divWidth - hx;
      // OR
      // calulated x + fieldwidth
      // return x + fieldWidth;
    } else if (align === "Center") {
      if (isImage) {
        imgWidth = imgRef.current.getBoundingClientRect().width;
        return x + imgWidth / 2;
      }
      return fieldWidth / 2 + x;
    }
  };

  const handleSubmit = async (formikValues: any) => {
    const temp = frameInputField.reduce((acc: any, field: any) => {
      const property = values[field.actual];
      acc[field.actual] = {
        ...property,
        x: setXForPostData(
          property.hx,
          property.x,
          field.actual === "qr",
          property.fontFamilyName,
          property.size,
          property.preference,
          field.display
        ),
      };
      
      return acc;
    }, {});

    const calculatedValues = {
      ...values,
      ...temp,
      isDefault: formikValues.isDefault,
      users: formikValues.isDefault ? userIds : formikValues.checked,
    };

    const callBackFun = () => {
      customizeShowToastMessageSuccess(
        `Frame ${params.id ? "Updated" : "Added"} Successfully`
      );
      navigate(adminRelativePath(SOCIAL_TEMPLATE_FRAMES));
    };

    if (!params.id) {
      const frameImageData = getFormData({ frameImage: values.frameImageURL });
      await postFrame(frameImageData, calculatedValues, false, callBackFun);
    }
    // frameImageURL => for Edit => string - if no change
    //                              file - if change ( then add id = frameId in formData )

    if (params.id) {
      const frameImageData = getFormData({
        frameImage: values.frameImageURL,
        id: values.frameId,
      });
      const isUpdate = typeof values.frameImageURL !== "string";
      isUpdate
        ? await postFrame(
            frameImageData,
            calculatedValues,
            isUpdate,
            callBackFun
          )
        : await updateFrameLayout(calculatedValues, callBackFun);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Assign User</div>
      </div>
      <Formik
        initialValues={{
          checked: params.id ? frameDataById : [],
          isDefault: isDefault || false,
        }}
        onSubmit={(values: any) => handleSubmit(values)}
      >
        {({ values, isSubmitting }) => (
          setIsAll(values?.checked?.length === users?.data?.length),
          (
            <Form>
              <div>
                {loading ? (
                  <Loader />
                ) : (
                  <>
                    <div className="mh-500px overflow-auto">
                      <label
                        className={`cursor-pointer d-flex bg-light rounded p-5 m-5 mb-0`}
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
                      <div role="group" className="card-body">
                        {users.data?.map((user: any, index: number) => {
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
                              {index !== users.data.length - 1 ? (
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
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-sm btn-primary">
                    {isSubmitting ? <>{PLEASE_WAIT}</> : "Confirm"}
                  </button>
                </div>
              </div>
            </Form>
          )
        )}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.assignFrameToUserReducer.loading,
    users: state.assignFrameToUserReducer.userList,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllUserNames: () => dispatch(getAllUserList()),
    postFrame: (
      frameImage: any,
      frameLayout: any,
      isUpdate: boolean,
      callBack?: Function
    ) =>
      dispatch(
        postFrameLayoutAndImage(frameImage, frameLayout, isUpdate, callBack)
      ),
    updateFrameLayout: (frameLayout: any, callBack?: Function) =>
      dispatch(postFrameLayout(frameLayout, callBack)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AssignFrameToUser);
