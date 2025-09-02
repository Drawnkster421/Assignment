// src/api/posts.js

export const fetchPosts = async () => {
  const res = await fetch("https://dummyjson.com/posts");
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = await res.json();
  return data.posts; // dummyjson returns { posts: [...] }
};

export const fetchPostById = async (id) => {
  const res = await fetch(`https://dummyjson.com/posts/${id}`);
  if (!res.ok) throw new Error("Failed to fetch post");
  return res.json();
};
