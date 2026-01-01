import { useAppSelector } from "../../hooks/hook";
import ErrorsPage from "../errors/ErrorsPage";
import { useLocation, Navigate } from "react-router-dom";
import { HOME_PAGE, ON_BOARDING } from "../../helpers/RoutesConstant";
import AppScreen from "../pages/appScreen";

interface props {
  children: any;
  role: string;
  module?: number;
}

const ProtectedRoute = ({ children, role, module }: props) => {
  const location = useLocation();
  const { data, loading } = useAppSelector(
    (state) => state.loginDetailsReducer
  );

  if (!loading && data) {
    if (
      data.isBrandInfoCompleted === false &&
      data.isSkipped === false &&
      data?.roleAndPermissions?.roleName !== "Admin" &&
      location.pathname !== ON_BOARDING
    ) {
      return <Navigate to={ON_BOARDING} />;
    }
    // if (data.isBrandInfoCompleted && location.pathname == ON_BOARDING) {
    //   return <Navigate to={HOME_PAGE} />;
    // }
    if (data?.roleAndPermissions?.roleName !== role) {
      return <ErrorsPage />;
    }
    if (module !== undefined && !data.apps.includes(module)) {
      return <AppScreen />;
    }
  }

  return children;
};

export default ProtectedRoute;
