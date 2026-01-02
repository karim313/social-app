import axios from "axios";

export default async function UploadPhoto(formData) {
    try {
        const { data } = await axios.put("https://linked-posts.routemisr.com/users/upload-photo", formData, {
            headers: {
                token: localStorage.getItem("token")
            }
        });
        return data;
    } catch (err) {
        console.error("UploadPhoto Error:", err.response?.data || err.message);
        return { 
            error: err.response?.data?.message || err.message,
            status: err.response?.status 
        };
    }
}

