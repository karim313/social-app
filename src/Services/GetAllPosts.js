import axios from "axios";

export default async function GetAllPosts() {
    try {
        const { data } = await axios.get("https://linked-posts.routemisr.com/posts", {
            headers: {
                token: localStorage.getItem("token")
            },params:{
                sort:"-createdAt",
            }
            
        });

        return data;
    } catch (err) {
        console.error(err.response?.data || err.message);
        return { error: err.response?.data || err.message };
    }
}
