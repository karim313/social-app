import axios from "axios";

export default async function GetUserPosts(userId) {
    try {
        const { data } = await axios.get(`https://linked-posts.routemisr.com/users/${userId}/posts?limit=2`, {
            headers: {
                token: localStorage.getItem("token")
            }
        });
        return data;
    } catch (err) {
        console.error(err);
        return { error: err.response?.data || err.message };
    }
}
