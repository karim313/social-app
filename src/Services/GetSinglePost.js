import axios from "axios";

export default async function getSinglePost(postId) {
    try{
        let {data} = await axios.get("https://linked-posts.routemisr.com/posts/"+postId,{
            headers:{
                token:localStorage.getItem('token'),
                
            },
            
        });
        console.log(data);
        
        return data;
        
    }catch(err){
        console.log(err.response.data);
        console.log("hiiiiiiiiiii");
    
    }
}