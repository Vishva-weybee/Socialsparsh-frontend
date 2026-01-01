import {
  FC,
  useState,
  useEffect,
  createContext,
  useContext,
  useRef,
  Dispatch,
  SetStateAction,
} from "react";
import { LayoutSplashScreen } from "../../../../_metronic/layout/core";
import { AuthModel, UserModel } from "./_models";
import * as authHelper from "./AuthHelpers";
import { WithChildren } from "../../../../_metronic/helpers";
import { useDispatch } from "react-redux";
import moment from "moment";
import ReactGA from "react-ga4";
import { deleteCookie, getCurrentTimePlusOneDay } from "@src/app/helpers/helperFunction";
import { useLocation, useNavigate } from "react-router";
type AuthContextProps = {
  auth: AuthModel | undefined;
  saveAuth: (auth: AuthModel | undefined) => void;
  currentUser: UserModel | undefined;
  setCurrentUser: Dispatch<SetStateAction<UserModel | undefined>>;
  logout: () => void;
};

const initAuthContextPropsState = {
  auth: authHelper.getAuth(),
  saveAuth: () => {},
  currentUser: undefined,
  setCurrentUser: () => {},
  logout: () => {},
};

const AuthContext = createContext<AuthContextProps>(initAuthContextPropsState);

const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider: FC<WithChildren> = ({ children }) => {
  const [auth, setAuth] = useState<AuthModel | undefined>(authHelper.getAuth());
  const [currentUser, setCurrentUser] = useState<UserModel | undefined>();
  const dispatch = useDispatch();
  const Request = (type: string) => {
    return { type: type };
  };
  const saveAuth = (auth: AuthModel | undefined) => {
    // setAuth(auth);
    // if (auth) {
    //   authHelper.setAuth(auth);
    // } else {
    //   authHelper.removeAuth();
    // }

    if (auth?.data?.token) {
      setAuth(auth.data.token);
      authHelper.setAuth(auth.data);
      // Create Cookie
      document.cookie = `expiration_time=${getCurrentTimePlusOneDay()}; Path=/;`;
    } else {
      authHelper.removeAuth();
    }
  };

  const logout = () => {
    ReactGA.event("logout", {
      category: "Account",
      label: moment(),
    });
    saveAuth(undefined);
    setAuth(undefined);
    // Kill Cookie
    deleteCookie("expiration_time");
    deleteCookie("social-auth-token");
    setCurrentUser(undefined);
    dispatch(Request("USER_LOGOUT"));
    authHelper.removeAuth();
    // Clear cached domain details
    localStorage.removeItem('domainDetails');
  };

  return (
    <AuthContext.Provider
      value={{ auth, saveAuth, currentUser, setCurrentUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const AuthInit: FC<WithChildren> = ({ children }) => {
  const { auth, logout, setCurrentUser } = useAuth();
  const didRequest = useRef(false);
  const [showSplashScreen, setShowSplashScreen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  // We should request user by authToken (IN OUR EXAMPLE IT'S API_TOKEN) before rendering the application
  useEffect(() => {
    const requestUser = async (apiToken: any) => {
      try {
        if (!didRequest.current) {
          // const {data} = await getUserByToken(apiToken)
          // if (data) {
          //   setCurrentUser(data)
          // }
          if (apiToken) {
            setCurrentUser(apiToken);
          }
        }
      } catch (error) {
        if (!didRequest.current) {
          logout();
        }
      } finally {
        setShowSplashScreen(false);
      }

      return () => (didRequest.current = true);
    };

    // if (auth) {
    //   // if (auth && auth.api_token) {
    //   requestUser(auth);
    //   // requestUser(auth.api_token)
    // } else {
    //   logout();
    //   setShowSplashScreen(false);
    // }
    // eslint-disable-next-line
    if(location.pathname === "/logout" && window.isNative){
      logout();
      setShowSplashScreen(false);
      navigate("/auth/login")
    }

    if (auth) {
      requestUser(auth);
    } else {
      logout();
      setShowSplashScreen(false);
    }
  }, []);

  return showSplashScreen ? <LayoutSplashScreen /> : <>{children}</>;
};

export { AuthProvider, AuthInit, useAuth };
