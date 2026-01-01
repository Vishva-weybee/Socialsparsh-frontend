import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import { getRolesAndPermission } from "../../../reducers/adminReducers/rolesAndPermissionDetails/rolesAndPermissionDetailAction";
import Loader from "../../commomComponent/common/Loader";
import { BackBtn } from "../../commomComponent/common/BackBtn";
import UserAndRolesModal from "./UserAndRolesModal";
import { Modal } from "bootstrap";
// import $ from 'jquery';

interface Props {
  getAllRolesAndPermission: any;
  rolesAndPermissionData: any;
  rolesAndPermissionLoading: any;
}

const UsersAndRoles = ({
  getAllRolesAndPermission,
  rolesAndPermissionData,
  rolesAndPermissionLoading,
}: Props) => {
  const [roleId, setRoleId] = useState(null);
  const [modalElement, setModalElement] = useState<HTMLElement | null>(null);
  const [myModal, setMyModal] = useState<Modal | null>(null);

  const handleShow = () => {
    if (modalElement) {
      setMyModal(new Modal(modalElement));
      myModal?.show();
    }
  };

  const closeModal = () => {
    myModal?.hide();
  };

  const modalRef = useRef();
  useEffect(() => {
    getAllRolesAndPermission();
  }, []);
  useEffect(() => {}, []);

  const handleActions = (id: any) => {
    if (id) {
      setRoleId(id);
    }
  };

  const refreshRolesList = () => {
    getAllRolesAndPermission();
  };

  return (
    <div id="kt_app_content" className="app-content flex-column-fluid">
      <div className="app-container container-xxl">
        <div className="d-flex mb-4">
          <BackBtn />
          <span className="head4">Roles List</span>
        </div>
        {rolesAndPermissionLoading && <Loader />}
        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-5 g-xl-9">
          {!rolesAndPermissionLoading &&
            rolesAndPermissionData?.data?.map((role: any, index: any) => {
              return (
                <div className="col-md-4">
                  <div className="card card-flush h-md-100">
                    <div className="card-header">
                      <div className="card-title">
                        <h2>{role.role}</h2>
                      </div>
                    </div>

                    <div className="card-body pt-1">
                      <div className="fw-bold text-gray-600 mb-5">
                        Total users with this role: {role.numberOfUsers}
                      </div>
                      <div className="d-flex flex-column text-gray-600">
                        {role?.permissions?.length === 0 && (
                          <div>
                            <span className="text-dark">
                              No permissions assigned
                            </span>
                          </div>
                        )}
                        {role?.permissions?.map(
                          (permission: any, index: any) => {
                            return (
                              <div
                                className="d-flex align-items-center py-2"
                                key={index}
                              >
                                <span className="bullet bg-primary me-3"></span>
                                {permission.permissionName}
                              </div>
                            );
                          }
                        )}
                      </div>
                    </div>
                    <div className="card-footer flex-wrap pt-0">
                      <div className="d-flex justify-content-start">
                        <button
                          type="button"
                          className="btn btn-light btn-active-primary my-1 me-2"
                          data-toggle="modal"
                          data-target="#userAndRolesModal"
                          onClick={() => handleActions(role.roleId)}
                        >
                          Edit Role
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          {!rolesAndPermissionLoading && (
            <div className="col-md-4">
              <div className="card h-md-100">
                <div className="card-body d-flex flex-center">
                  <button
                    type="button"
                    className="btn btn-clear d-flex flex-column flex-center"
                    data-toggle="modal"
                    data-target="#userAndRolesModal"
                    onClick={handleShow}
                  >
                    <img
                      src="/media/images/addrole.png"
                      alt=""
                      className="mw-100 mh-150px mb-7"
                    />

                    <div className="fw-bold fs-3 text-gray-600 text-hover-primary">
                      Add New Role
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <UserAndRolesModal
          modalRef={modalRef}
          roleId={roleId}
          setRoleId={setRoleId}
          onCloseModal={closeModal}
          onRefreshRolesList={refreshRolesList}
        />
        {/* <UserAndRolesModal /> */}
      </div>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    rolesAndPermissionData:
      state.rolesAndPermissionDetailReducer.rolesAndPermissionData,
    rolesAndPermissionLoading: state.rolesAndPermissionDetailReducer.loading,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllRolesAndPermission: () => dispatch(getRolesAndPermission()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UsersAndRoles);
