import React from "react";
import { Image } from "@heroui/react";

export default function PostBody({ body, image }) {
  return (
    <div className="flex flex-col gap-4">
      {body && (
        <p className="text-gray-700 text-md leading-relaxed whitespace-pre-wrap">
          {body}
        </p>
      )}
      {image && (
        <div className="rounded-xl overflow-hidden border border-gray-100">
          <Image
            src={image}
            alt="Post content"
            className="w-full object-cover max-h-[500px]"
            radius="lg"
          />
        </div>
      )}
    </div>
  );
}

