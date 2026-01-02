import axios from "axios";


export default async function GetUserData() {

    try{
        let {data} = await axios.get("https://linked-posts.routemisr.com/users/profile-data",{
            headers: {
                token: localStorage.getItem("token")
            }
        })
        return data;
    }catch(err){
        console.log(err);
        
    }

}