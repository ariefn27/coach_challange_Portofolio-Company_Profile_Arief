import api from "./backendless";

/* GET BLOG */

export async function fetchBlogs() {
  const res = await api.get("/data/blog?sortBy=created%20desc");
  return res.data;
}

/* CREATE BLOG */

export async function createBlog(data: { title: string; content: string }) {
  const token = localStorage.getItem("user-token");

  if (!token) {
    throw new Error("Not logged in");
  }

  const res = await api.post("/data/blog", data, {
    headers: {
      "user-token": token,
    },
  });

  return res.data;
}
