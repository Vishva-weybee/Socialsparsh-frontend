import { useEffect } from "react";
import { connect } from "react-redux";
import { KTSVG } from "../../../../_metronic/helpers";
import {
  deleteUser,
  getUserWithRoles,
} from "../../../reducers/adminReducers/userWithRolesDetails/userWithRolesDetailAction";
import { useLocation } from "react-router-dom";
import { adminRelativePath } from "../../../helpers/relativePath";
import {
  SOCIAL_CATEGORY_EDIT,
  USER_COMPANY_DETAILS,
  USER_DETAILS,
} from "../../../helpers/RoutesConstant";
import { searchparam } from "../../../helpers/helperFunction";
import ItemListTable from "../../commomComponent/social/listTable/ItemListTable";
import TableActions from "../../commomComponent/social/listTable/TableActions";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

interface Props {
  getAllUsersdetails: any;
  allUsersData: any;
  allUsersLoading: any;
  details: any;
  useStatusChange: any;
}

const ACTION_ICONS = [
  {
    to: SOCIAL_CATEGORY_EDIT,
    icon: (
      <KTSVG
        path="/media/icons/duotune/art/art005.svg"
        className="svg-icon-3"
      />
    ),
    title: "Edit",
  },
];

const UserList = ({
  getAllUsersdetails,
  allUsersData,
  allUsersLoading,
  details,
  useStatusChange,
}: Props) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const location = useLocation();

  useEffect(() => {
    getAllUsersdetails({ ...searchObj });
  }, [searchObj]);

  const handleSorting = async (e: any) => {
    if (e.target.id !== "NULL") {
      if (
        location.pathname.includes("users") ||
        location.pathname.includes("template")
      ) {
        let orderby = searchParams.get("SortType") || "Desc";
        setSearchParams({
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
        await handleSorting({
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      } else {
        let orderby = searchParams.get("SortType") || "Desc";
        setSearchParams({
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
        await handleSorting({
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      }
    }
  };

  const HEADER_DATA = [
    {
      class: "min-w-100px",
      title: "Registration Date",
      id: "registrationDate",
      columnName: "registrationDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.registrationDate}
        </div>
      ),
    },
    {
      class: "min-w-100px",
      title: "Phone Number",
      id: "phoneNumber",
      columnName: "phoneNumber",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.phoneNumber}
        </div>
      ),
    },
    {
      class: "min-w-100px",
      title: "Company Name",
      id: "companyName",
      columnName: "companyName",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6">
          {data.companyName}
        </div>
      ),
    },
    {
      class: "min-w-100px",
      title: "Referral Code",
      id: "NULL",
      columnName: "referralCode",
    },
    {
      class: "min-w-100px",
      title: "Status",
      id: "NULL",
      columnName: "statusId",
      customRender: (data: any, index: number) => {
        return (
          <>
            {data.statusId === 1 && (
              <span className="fs-7 badge badge-light-danger">
                Pending Verification
              </span>
            )}
            {data.statusId === 2 && (
              <span className="fs-7 badge badge-light-warning">
                Pending On-boarding
              </span>
            )}
            {data.statusId === 3 && (
              <span className="fs-7 badge badge-light-info">
                Pending Activation
              </span>
            )}
            {data.statusId === 4 && (
              <span className="fs-7 badge badge-light-success">Active</span>
            )}
            {data.statusId === 5 && (
              <span className="fs-7 badge badge-light-danger">Deleted</span>
            )}
          </>
        );
      },
    },
    {
      class: "min-w-100px",
      title: "Action",
      id: "NULL",
      columnName: "id",
      style: { textAlign: "right" },
      customRender: (data: any, index: number) => {
        return (
          <TableActions
            data={data}
            key={index}
            editUrl={adminRelativePath(
              `${USER_DETAILS}/${data.phoneNumber}/${USER_COMPANY_DETAILS}/${data.id}`
            )}
            onStatusChange={(id: any, isActive: boolean) =>
              useStatusChange(id, isActive, () =>
                getAllUsersdetails({ ...searchObj })
              )
            }
            statusKey="isActive"
          />
        );
      },
    },
  ];

  const userStatus = [
    {
      id: 1,
      status: "Pending Verification",
    },
    {
      id: 2,
      status: "Pending On-boarding",
    },
    {
      id: 3,
      status: "Pending Activation",
    },
    {
      id: 4,
      status: "Active",
    },
    {
      id: 5,
      status: "Deleted",
    },
    {
      id: "paid",
      status: "Paid",
    },
  ];

  const onOptionChange = (e: any) => {
    if (e.target.value !== "") {
      if (e.target.value === "paid") {
        // For "Paid" option, use IsPaid parameter instead of StatusId
        const { StatusId, ...rest } = searchObj;
        setSearchParams({
          ...rest,
          PageNumber: "1",
          IsPaid: "true",
        });
      } else {
        // For status options, use StatusId and remove IsPaid
        const { IsPaid, ...rest } = searchObj;
        setSearchParams({
          ...rest,
          PageNumber: "1",
          StatusId: e.target.value,
        });
      }
    } else {
      // Clear all filters
      const { StatusId, IsPaid, ...rest } = searchObj;
      setSearchParams(rest);
    }
  };

  return (
    <div>
      <ItemListTable
        className="card-lg mb-5 mb-xl-8"
        tableData={allUsersData}
        headerData={HEADER_DATA}
        title="Users"
        actionIcon={ACTION_ICONS}
        updateItem={deleteUser}
        getListData={getAllUsersdetails}
        addItem={""}
        loading={allUsersLoading}
        error={
          Object.keys(allUsersData).length > 0 ? allUsersData.data.error : ""
        }
        filterOptions={userStatus}
        optionValue={"status"}
        handleOptionChange={onOptionChange}
        filterParam="StatusId"
      />
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    allUsersData: state.userWithRoleDetailReducer.userWithRolesData,
    allUsersLoading: state.userWithRoleDetailReducer.loading,
    details: state.loginDetailsReducer.data,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllUsersdetails: (searchObj: searchparam) =>
      dispatch(getUserWithRoles(searchObj)),
    useStatusChange: (id: any, isActive: boolean, callback: any) =>
      dispatch(deleteUser(id, isActive, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UserList);
