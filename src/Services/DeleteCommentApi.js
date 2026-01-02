import axios from "axios";

export default async function DeleteCommentApi(commentId) {
    try{
        let {data} = await axios.delete("https://linked-posts.routemisr.com/comments/"+commentId,{
            headers:{
                token:localStorage.getItem("token")
            }
        })
        console.log(data.message);
        
        return data
    }
    catch(err){
        console.log(err);
        
    }
}