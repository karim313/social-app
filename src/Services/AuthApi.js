import axios from "axios";

export  async function AuthRegisterApi(userData) {
  try{
    let {data} = await axios.post("https://linked-posts.routemisr.com/users/signup", userData);
    console.log("done");
    
     return data;
    
  }catch(err){
    return err.response.data;
  }
  
}
export  async function AuthLoginApi(userData) {

  try{
    let {data} = await axios.post("https://linked-posts.routemisr.com/users/signin", userData);
    console.log("done");
    return data;
  }catch(err){
    return err.response.data;
  }

}