import CategoryMapping from "./CategoryMapping";
import VerifyUser from "./VerifyUser";
import { useLocation, useParams } from "react-router-dom";
import { Title } from "../../../commomComponent/common/Title";
import { adminRelativePath } from "../../../../helpers/relativePath";
import { USER_FRAMES, USER_LISTING } from "../../../../helpers/RoutesConstant";
import { useScreenWidth } from "../../../../helpers/helperFunction";
import { useState } from "react";
import ProfileHeaderComponent from "../../profile/ProfileHeaderComponent";
import BillingStatus from "../../profile/components/Billing/BillingStatus";
import AddUserBillDetails from "../../profile/components/Billing/AddUserBillDetails";
type Props = {};

function EditUser({}: Props) {
  let { id, userName } = useParams();
  const [status, setStatus] = useState(0);
  const { pathname } = useLocation();
  return (
    <>
      <div className="container-xxl">
        <Title
          titleName={`Update User - ${userName}`}
          breadcrumbClass="d-none"
          path={adminRelativePath(`${USER_LISTING}`)}
        />
      </div>
      <VerifyUser id={id} setUserStatus={setStatus} />
      <div>
        <ProfileHeaderComponent />
      </div>

      {!pathname.includes(USER_FRAMES) && (
        <>
          <AddUserBillDetails />
          <BillingStatus />
          <CategoryMapping id={id} />
        </>
      )}
    </>
  );
}

export default EditUser;
