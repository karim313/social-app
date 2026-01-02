import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import PostCard from '../Components/PostCard';
import LoadingScreen from '../Components/LoadingScreen';
import getSinglePost from '../Services/GetSinglePost';

export default function PostDetails() {
  const [post, setPost] = useState(null)
    let { id } = useParams();
    // console.log(id);

    async function getPost() {
      let response = await getSinglePost(id);
      if (response.message) {
      setPost(response.post);

      }
    }
    useEffect(() => {
      getPost();
    }, []);

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        {post ? (
          <PostCard post={post} commentLimit={post.comments.length} />
        ) : (
          <LoadingScreen />
        )}
      </div>
    </div>
  );
}

