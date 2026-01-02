import axios from "axios";

export default async function UpdateCommentApi(commentId, commentContent) {
    try{
        let {data} = await axios.put("https://linked-posts.routemisr.com/comments/"+commentId,{
            content: commentContent
        },{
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