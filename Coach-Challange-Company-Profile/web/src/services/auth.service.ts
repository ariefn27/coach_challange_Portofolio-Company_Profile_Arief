import api from "./backendless";

/* LOGIN */

export async function loginUser(email: string, password: string) {
  const res = await api.post("/users/login", {
    login: email,
    password,
  });

  const user = res.data;

  localStorage.setItem("user-token", user["user-token"]);
  localStorage.setItem("current-user", JSON.stringify(user));

  return user;
}

/* REGISTER */

export async function registerUser(
  email: string,
  password: string,
  name: string,
) {
  const res = await api.post("/users/register", {
    email,
    password,
    name,
  });

  return res.data;
}

/* LOGOUT */

export async function logoutUser() {
  const token = localStorage.getItem("user-token");

  try {
    if (token) {
      await api.get("/users/logout", {
        headers: {
          "user-token": token,
        },
      });
    }
  } catch (error) {
    console.log("Logout API failed, clearing local session anyway");
  }

  localStorage.removeItem("user-token");
  localStorage.removeItem("current-user");
}

/* CHECK LOGIN */

export function isLoggedIn() {
  return localStorage.getItem("user-token") !== null;
}
