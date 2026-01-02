import axios from "axios";

export default async function CreatePostApi(formData) {
  try {
    let res = await axios.post(
      "https://linked-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return res.data;
  } catch (err) {
    console.error("CreatePostApi Error:", err.response?.data || err.message);
    return err.response?.data || { message: "error", error: err.message };
  }
}

