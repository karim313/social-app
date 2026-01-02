import axios from "axios";

export default async function ChangePassword(values) {
    try {
        const { data } = await axios.patch("https://linked-posts.routemisr.com/users/change-password", values, {
            headers: {
                token: localStorage.getItem("token")
            }
        });
        return data;
    } catch (err) {
        return { error: err.response?.data || err.message };
    }
}
