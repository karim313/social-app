// import { Button } from "@heroui/react";
// import React, { useState } from "react";
// import createComment from "../../Services/CreateComment";

// export default function CreateComments({postId , post}) {
// const [commentContent, setCommentContent] = useState('')
// const [isLoading, setIsLoading] = useState(false)
// const [comments, setComments] = useState(postId.comments)

  
//   async function createComments(e) {
//     e.preventDefault();
//     setIsLoading(true);
//     let response = await createComment(commentContent, postId); 
//     if(response.message){
//       console.log(response.message);
//       console.log(response.comments);
      
//       setComments(response.comments) 
//       console.log(commentContent);
      
//       // setCommentContent('');
//       // console.log(commentContent);
//     }
//     setIsLoading(false);

//   }
  
//   return (
//     <>
//       <form className="relative" onSubmit={createComments}>
//         <input 
//           value={commentContent}
//           onChange={(e)=>{setCommentContent(e.target.value)}}
//           className="pt-2 pb-2 pl-3 w-full h-11 bg-slate-100 dark:bg-slate-600 rounded-lg placeholder:text-slate-600 dark:placeholder:text-slate-300 font-medium pr-20"
//           type="text"
//           placeholder="Write a comment"
//         />
//         <span className="flex absolute right-1 top-1/3 -mt-3 items-center">
//           <Button
//   type="submit"
//   className="text-primary bg-transparent"
//   disabled={isLoading || commentContent.length < 2}
//   isLoading={isLoading}
// >
//   Create Comment
// </Button>

//         </span>
//       </form>
//     </>
//   );
// }
