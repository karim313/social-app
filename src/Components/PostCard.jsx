import React, { useContext, memo } from "react";
import { Card, CardBody } from "@heroui/react";
import PostHeader from "./Card/PostHeader";
import PostBody from "./Card/PostBody";
import PostFooter from "./Card/PostFooter";
import Comment from "./Comments/Comment";
import { AuthContext } from "../Context/AuthContext";
import DropDownAction from "./DropDownAction";

const PostCard = memo(({ post, commentLimit }) => {
  if (!post || !post.user) return null;
  const { userData } = useContext(AuthContext);

  return (
    <Card className="w-full border-none shadow-sm hover:shadow-md transition-shadow bg-white/90 backdrop-blur-sm">
      <CardBody className="p-4 sm:p-6">

        <div className="flex justify-between items-start">
          <PostHeader
            photo={post.user?.photo}
            name={post.user?.name}
            date={post.createdAt}
          />
          {userData?.user?._id === post.user?._id && (
            <div className="z-10">
                <DropDownAction />
            </div>
          )}
        </div>
        
        <PostBody body={post.body} image={post.image} />
        
        <PostFooter />
        
        <div className="mt-4">
            <Comment post={post} postId={post.id} commentLimit={commentLimit} />
        </div>
      </CardBody>
    </Card>
  );
});

export default PostCard;


