import axios from "axios";

export default async function GetCommentsPost(postId) {
    try{
        let {data} = await axios.get("https://linked-posts.routemisr.com/posts/"+postId+"/comments",{
            headers:{
                token:localStorage.getItem("token")
            },
            
        })
        console.log(data);
        
        return data
    }
    catch(err){
        console.log(err);
        
    }
}