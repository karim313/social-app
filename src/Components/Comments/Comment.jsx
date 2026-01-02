import React, { useContext, useState } from "react";
import userPlaceholder from "../../assets/user.png";
import { Link } from "react-router-dom";
import { Button, Input, Avatar, Divider } from "@heroui/react";
import CreateComment from "../../Services/CreateComment";
import DropDownAction from "../DropDownAction";
import { AuthContext } from "../../Context/AuthContext";
import GetCommentsPost from "../../Services/GetCommentsPost";
import UpdateCommentApi from "../../Services/UpdateCommentApi";

export default function Comment({ post, postId, commentLimit }) {
  const [comments, setComments] = useState(post.comments || []);
  const [commentContent, setCommentContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { userData } = useContext(AuthContext);
  const [commentUpdateValue, setCommentUpdateValue] = useState("");
  const [updatingCommentId, setUpdatingCommentId] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  async function createComments(e) {
    e.preventDefault();
    if (!commentContent.trim()) return;

    setIsLoading(true);
    try {
        const response = await CreateComment(commentContent, postId);
        if (response.comments) {
          setComments(response.comments);
          setCommentContent("");
        }
    } catch (error) {
        console.error("Error creating comment:", error);
    } finally {
        setIsLoading(false);
    }
  }

  async function getCommentsPost() {
    let response = await GetCommentsPost(postId);
    if (response) setComments(response.comments);
  }

  async function handleUpdateComment(e, commentId, updatedContent) {
    e.preventDefault();
    setIsUpdating(true);
    try {
        let response = await UpdateCommentApi(commentId, updatedContent);
        if (response) {
          setUpdatingCommentId(null);
          await getCommentsPost();
        }
    } catch (error) {
        console.error("Error updating comment:", error);
    } finally {
        setIsUpdating(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form className="flex items-center gap-3" onSubmit={createComments}>
        <Avatar
          size="sm"
          src={userData?.user?.photo}
          className="flex-shrink-0"
        />
        <div className="relative flex-1">
            <input
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              className="w-full h-10 px-4 py-2 bg-gray-50 border border-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
              type="text"
              placeholder="Write a comment..."
            />
            <Button
                isIconOnly
                size="sm"
                variant="light"
                color="primary"
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
                isDisabled={isLoading || !commentContent.trim()}
                isLoading={isLoading}
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                </svg>
            </Button>
        </div>
      </form>

      <div className="flex flex-col gap-4">
        {comments.slice(0, commentLimit).map((comment) => (
          <div key={comment._id} className="flex flex-col gap-2 group">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <Avatar
                  size="sm"
                  src={comment.commentCreator?.photo || userPlaceholder}
                  className="mt-1"
                />
                <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-none">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-gray-800">
                      {comment.commentCreator?.name}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString() : ""}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-snug">
                    {comment.content}
                  </p>
                </div>
              </div>

              {userData?.user?._id === comment.commentCreator?._id && (
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropDownAction 
                        commentId={comment._id} 
                        callBack={getCommentsPost} 
                        commentContent={comment.content} 
                        setCommentUpdateValue={setCommentUpdateValue} 
                        setUpdatingCommentId={setUpdatingCommentId} 
                    />
                </div>
              )}
            </div>

            {updatingCommentId === comment._id && (
              <form className="flex gap-2 pl-11" onSubmit={(e) => handleUpdateComment(e, comment._id, commentUpdateValue)}>
                <Input
                  size="sm"
                  variant="flat"
                  value={commentUpdateValue}
                  onValueChange={setCommentUpdateValue}
                  className="flex-1"
                />
                <Button 
                    size="sm" 
                    color="primary" 
                    type="submit" 
                    isDisabled={isUpdating} 
                    isLoading={isUpdating}
                >
                    Update
                </Button>
                <Button 
                    size="sm" 
                    variant="light"
                    onClick={() => setUpdatingCommentId(null)}
                >
                    Cancel
                </Button>
              </form>
            )}
          </div>
        ))}

        {comments.length > commentLimit && (
          <div className="w-full pt-2">
            <Button
              as={Link}
              to={`/post-details/${postId}`}
              variant="light"
              color="primary"
              size="sm"
              className="w-full font-medium"
            >
              View {comments.length - commentLimit} more comments
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

