import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./core/Auth";
import { adminRelativePath } from "../../helpers/relativePath";
import { HOME_PAGE } from "../../helpers/RoutesConstant";

const RedirectRoute = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (auth === undefined) {
      navigate("/auth/login");
    } else {
      if (localStorage.getItem("role") === "Admin") {
        navigate(adminRelativePath(""));
      } else {
        navigate(HOME_PAGE);
      }
    }
  }, [auth]);

  return <></>;
};

export default RedirectRoute;
