import axios from "axios";
import { LOGIN_URL } from "../app/components/auth/core/_requests";

const AUTH_LOCAL_STORAGE_KEY = "kt-auth-react-v";
const AUTH_TIMEOUT_IN_MINUTES = 1440;
const AUTH_COOKIE_KEY = "social-auth-token";
const AUTH_ROLE = "role";

// const baseUrl = `http://127.0.0.1:5173/accounts`;
const baseUrl = `import.meta.env.REACT_APP_API_URL/accounts`;
// const accountSubject = new BehaviorSubject(null);

export const accountService = {
  facebooklogin,
  apiAuthenticate,
  facebooklogout,
  getAll,
  getById,
  update,
  delete: _delete,
};

async function facebooklogin(callback) {
  const { authResponse } = await new Promise((resolve) =>
    window.FB.login(resolve, {
      scope:
        "public_profile,email,pages_show_list,pages_manage_posts,instagram_content_publish,instagram_basic",
    })
  );
  // const { authResponse } = await new Promise(window.FB.login);
  if (!authResponse) return;
  await apiAuthenticate({ ...authResponse, rememberMe: "false" }, (res) =>
    callback(res)
  );
}

async function apiAuthenticate({ accessToken, userID, rememberMe }, callback) {
  try {
    const response = await axios.post(LOGIN_URL, {
      type: "facebook",
      accessToken: accessToken,
      userId: userID,
      rememberMe: rememberMe,
    });
    if (response.status == 200) {
      callback(response);
    }
  } catch (error) {}
}

export async function facebooklogout() {
  const response = await new Promise(window.FB.logout);
}

function getAll() {
  return axios.get(baseUrl).then((response) => response.data);
}

function getById(id) {
  return axios.get(`${baseUrl}/${id}`).then((response) => response.data);
}

async function update(id, params) {
  const response = await axios.put(`${baseUrl}/${id}`, params);
  let account = response.data;

  return account;
}

async function _delete(id) {
  await axios.delete(`${baseUrl}/${id}`);
  if (id === accountSubject.value?.id) {
    // auto logout if the logged in account was deleted
    logout();
  }
}
