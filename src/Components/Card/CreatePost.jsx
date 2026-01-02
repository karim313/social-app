import React, { useState } from "react";
import { Button, Textarea, Card, CardBody } from "@heroui/react";
import CreatePostApi from "../../Services/CreatrPostApi";

export default function CreatePost({ callBack }) {
  const [postContent, setPostContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [imageValue, setImageValue] = useState("");
  const [image, setImage] = useState(null);
  const [myUrl, setMyUrl] = useState(null);

  function getUrl(e) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMyUrl(url);
    setImage(file);
  }

  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!postContent.trim() && !image) return;

    const formData = new FormData();
    if (postContent.trim()) formData.append("body", postContent);
    if (image) formData.append("image", image);

    setIsLoading(true);
    setError(null);
    try {
      const res = await CreatePostApi(formData);
      if (res.message === "success") {
        callBack();
        setPostContent("");
        setImageValue("");
        setImage(null);
        setMyUrl(null);
      } else {
        setError(res.error || res.message || "Failed to create post. Please try again.");
      }
    } catch (error) {
      console.error("Error creating post:", error);
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }


  function closeImage() {
    setMyUrl(null);
    setImageValue("");
    setImage(null);
  }

  return (
    <Card className="w-full mb-6 shadow-md border-none bg-white/80 backdrop-blur-md">
      <CardBody>

        <form className="flex flex-col w-full gap-4" onSubmit={handleSubmit}>
          <Textarea
            variant="flat"
            placeholder="What's on your mind?"
            className="w-full"
            minRows={3}
            value={postContent}
            onValueChange={setPostContent}
          />
          {error && <p className="text-red-500 text-xs px-2">{error}</p>}

          {myUrl && (
            <div className="w-full relative group">
              <img
                src={myUrl}
                alt="Upload preview"
                className="w-full rounded-xl object-cover max-h-[400px]"
              />
              <Button
                isIconOnly
                size="sm"
                color="danger"
                variant="flat"
                className="absolute top-2 right-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={closeImage}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </Button>
            </div>
          )}

          <div className="flex justify-between items-center border-t pt-3 border-gray-100">
            <label className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors flex items-center gap-2 text-gray-600">
              <input
                type="file"
                onChange={(e) => {
                  getUrl(e);
                  setImageValue(e.target.value);
                }}
                value={imageValue}
                className="hidden"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6 text-primary"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <span className="text-sm font-medium">Photo</span>
            </label>
            <Button
              type="submit"
              color="primary"
              variant="solid"
              className="px-8 font-semibold"
              isLoading={isLoading}
              isDisabled={!postContent.trim() && !image}
            >
              Post
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}

