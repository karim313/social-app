// // src/Context/CommentsContext.jsx
// import { createContext, useState, useEffect } from "react";
// import GetAllPosts from "../Services/GetAllPosts";

// export const CommentsContext = createContext();

// export default function CommentsContextProvider({ children }) {
//   const [comments, setComments] = useState([]); // global comments state

//   useEffect(() => {
//     async function getAllComments() {
//       try {
//         const res = await GetAllPosts();
//         if (res.message && res.posts) {
//           // flatten all comments from all posts
//           const allComments = res.posts.flatMap(post => post.comments || []);
//           setComments(allComments);
//         }
//       } catch (error) {
//         console.error("Failed to fetch comments:", error);
//       }
//     }

//     getAllComments();
//   }, []);

//   return (
//     <CommentsContext.Provider value={{ comments, setComments }}>
//       {children}
//     </CommentsContext.Provider>
//   );
// }
