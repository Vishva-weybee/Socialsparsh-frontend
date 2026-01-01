import { useFormik } from "formik";
import React, { useEffect, useRef } from "react";
import { connect } from "react-redux";
import { SUBMIT } from "../../../helpers/GlobalConstants";
import { getPermissions } from "../../../reducers/adminReducers/permissionDetails/permissionDetailAction";
import {
  addRole,
  getRoleById,
  updateRole,
} from "../../../reducers/adminReducers/userWithRolesDetails/userWithRolesDetailAction";
import Loader from "../../commomComponent/common/Loader";

interface Props {
  getAllPermissions: any;
  allPermissions: any;
  allPermissionsLoading: any;
  addRoleDispatch: any;
  roleId: any;
  updateRoleDispatch: any;
  getRoleByIdDispatch: any;
  rolesByIdData: any;
  rolesByIdLoading: any;
  onRefreshRolesList: any;
  onCloseModal: any;
  modalRef: any;
  setRoleId: any;
}

interface Permission {
  permissionId: string;
  canView: boolean;
  canAdd: boolean;
  canUpdate: boolean;
  canDelete: boolean;
}

interface FormValues {
  roleName: string;
  permissions: Record<string, Permission>;
}

const initialValues: FormValues = {
  roleName: "",
  permissions: {},
};

const UserAndRolesModal = ({
  getAllPermissions,
  allPermissions,
  allPermissionsLoading,
  addRoleDispatch,
  roleId,
  updateRoleDispatch,
  getRoleByIdDispatch,
  rolesByIdData,
  onCloseModal,
  onRefreshRolesList,
  setRoleId,
}: Props) => {
  const closeRef: any = useRef(null);
  const onSubmit = async (values: any) => {
    try {
      const { roleName, permissions } = values;
      // const formattedPermissions = Object.keys(permissions).map(
      //   (permissionId) => {
      //     const { canView, canAdd, canUpdate, canDelete } =
      //       permissions[permissionId];
      //     return {
      //       permissionId,
      //       permissionName: "", // set the permission name if available
      //       canView: canView === true,
      //       canAdd: canAdd === true,
      //       canUpdate: canUpdate === true,
      //       canDelete: canDelete === true
      //     };
      //   }
      // );

      const formattedPermissions = Object.keys(permissions).map(
        (permissionId) => {
          const { canView, canAdd, canUpdate, canDelete } =
            permissions[permissionId];
          return {
            permissionId,
            permissionName: "", // set the permission name if available
            canView: !!canView, // convert to boolean
            canAdd: !!canAdd, // convert to boolean
            canUpdate: !!canUpdate, // convert to boolean
            canDelete: !!canDelete, // convert to boolean
          };
        }
      );

      if (!roleId) {
        await addRoleDispatch({
          roleName,
          permissions: formattedPermissions,
        });
        onRefreshRolesList();
        onCloseModal();
        closeRef?.current?.click();
      }
      if (roleId) {
        await updateRoleDispatch({
          roleName,
          roleId,
          permissions: formattedPermissions,
        });
        onRefreshRolesList();
        onCloseModal();
        closeRef?.current?.click();
      }
    } catch (error) {}
  };

  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  useEffect(() => {
    getAllPermissions();
  }, []);

  useEffect(() => {
    if (roleId) {
      getRoleByIdDispatch(roleId);
    }
  }, [roleId]);

  useEffect(() => {
    const data = rolesByIdData && rolesByIdData?.data?.data?.permissions;
    if (data) {
      const newData = {} as any;
      data.forEach((Permissions: any) => {
        newData[Permissions.permissionId] = {
          canView: Permissions.canView ? ["on"] : false,
          canAdd: Permissions.canAdd ? ["on"] : false,
          canDelete: Permissions.canDelete ? ["on"] : false,
          canUpdate: Permissions.canUpdate ? ["on"] : false,
        };
      });
      formik.setFieldValue("permissions", newData);
      formik.setFieldValue("roleName", rolesByIdData?.data?.data?.role);
    }
  }, [rolesByIdData]);
  return (
    <>
      <div
        className="modal fade"
        id="userAndRolesModal"
        role="dialog"
        aria-labelledby="userAndRolesLabel"
        aria-hidden="true"
        data-backdrop="static"
      >
        <div className="modal-dialog mw-750px" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="userAndRolesLabel">
                Users and Roles
              </h5>
              <button
                type="button"
                className="btn btn-primary btn-sm p-2 d-flex justify-content-center"
                data-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa fa-times p-0"></i>
              </button>
            </div>
            <div className="modal-body">
              <form className="form" onSubmit={formik.handleSubmit}>
                <div
                  className="d-flex flex-column scroll-y me-n7 pe-7"
                  id="kt_modal_add_role_scroll"
                  data-kt-scroll="true"
                  data-kt-scroll-activate="{default: false, lg: true}"
                  data-kt-scroll-max-height="auto"
                  data-kt-scroll-dependencies="#kt_modal_add_role_header"
                  data-kt-scroll-wrappers="#kt_modal_add_role_scroll"
                  data-kt-scroll-offset="300px"
                >
                  <div className="fv-row mb-10">
                    <label className="fs-5 fw-bold form-label mb-2">
                      <span className="required">Role name</span>
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-solid"
                      name="roleName"
                      id="roleName"
                      onChange={formik.handleChange}
                      value={`${formik.values.roleName}`}
                    />
                  </div>
                  <div className="fv-row">
                    <label className="fs-5 fw-bold form-label mb-2">
                      Role Permissions
                    </label>
                    {allPermissionsLoading && <Loader />}
                    <div className="table-responsive">
                      <table className="table align-middle table-row-dashed fs-6 gy-5">
                        <tbody>
                          {allPermissions?.data?.map((permission: any) => {
                            const permissionId = permission.id;
                            const permissionName = permission.name;
                            return (
                              <tr key={permissionId}>
                                <td>{permissionName}</td>
                                <td>
                                  <label className="form-check form-check-sm form-check-custom form-check-solid me-5 me-lg-20">
                                    <input
                                      type="checkbox"
                                      className="form-check-input"
                                      name={`permissions.${permissionId}.canView`}
                                      // onChange={formik.handleChange}
                                      onChange={(e) => {
                                        formik.setFieldValue(
                                          `permissions.${permissionId}.canView`,
                                          e.target.checked
                                        );
                                      }}
                                      checked={
                                        formik.values.permissions[permissionId]
                                          ?.canView
                                      }
                                    />
                                    <span className="form-check-label">
                                      View
                                    </span>
                                  </label>
                                </td>
                                <td>
                                  <label className="form-check form-check-sm form-check-custom form-check-solid me-5 me-lg-20">
                                    <input
                                      type="checkbox"
                                      className="form-check-input"
                                      name={`permissions.${permissionId}.canAdd`}
                                      // onChange={formik.handleChange}
                                      onChange={(e) => {
                                        formik.setFieldValue(
                                          `permissions.${permissionId}.canAdd`,
                                          e.target.checked
                                        );
                                      }}
                                      checked={
                                        formik.values.permissions[permissionId]
                                          ?.canAdd
                                      }
                                    />
                                    <span className="form-check-label">
                                      Add
                                    </span>
                                  </label>
                                </td>
                                <td>
                                  <label className="form-check form-check-sm form-check-custom form-check-solid me-5 me-lg-20">
                                    <input
                                      type="checkbox"
                                      className="form-check-input"
                                      name={`permissions.${permissionId}.canUpdate`}
                                      // onChange={formik.handleChange}
                                      onChange={(e) => {
                                        formik.setFieldValue(
                                          `permissions.${permissionId}.canUpdate`,
                                          e.target.checked
                                        );
                                      }}
                                      checked={
                                        formik.values.permissions[permissionId]
                                          ?.canUpdate
                                      }
                                    />
                                    <span className="form-check-label">
                                      Update
                                    </span>
                                  </label>
                                </td>
                                <td>
                                  <label className="form-check form-check-sm form-check-custom form-check-solid me-5 me-lg-20">
                                    <input
                                      type="checkbox"
                                      className="form-check-input"
                                      name={`permissions.${permissionId}.canDelete`}
                                      onChange={(e) => {
                                        formik.setFieldValue(
                                          `permissions.${permissionId}.canDelete`,
                                          e.target.checked
                                        );
                                      }}
                                      checked={
                                        formik.values.permissions[permissionId]
                                          ?.canDelete
                                      }
                                    />
                                    <span className="form-check-label">
                                      Delete
                                    </span>
                                  </label>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onCloseModal(setRoleId(null))}
                    data-dismiss="modal"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    // data-dismiss="modal"
                  >
                    Save changes
                  </button>
                  <input type={"hidden"} data-dismiss="modal" ref={closeRef} />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    allPermissions: state.permissionDetailReducer.permissions,
    allPermissionsLoading: state.permissionDetailReducer.loading,
    rolesByIdLoading: state.rolesByIdReducer.loading,
    rolesByIdData: state.rolesByIdReducer.roleById,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllPermissions: () => dispatch(getPermissions()),
    addRoleDispatch: (data: any) => dispatch(addRole(data)),
    updateRoleDispatch: (formData: object) => dispatch(updateRole(formData)),
    getRoleByIdDispatch: (id: any) => dispatch(getRoleById(id)),
  };
};

const connectAllPermissionsDetails = connect(
  mapStateToProps,
  mapDispatchToProps
)(UserAndRolesModal);
export default connectAllPermissionsDetails;
