import React from "react";
import { User } from "@heroui/react";
import userPlaceholder from "../../assets/user.png";

export default function PostHeader({ photo, name, date }) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="flex items-center justify-between w-full mb-4">
      <User
        name={<span className="font-bold text-gray-800">{name}</span>}
        description={<span className="text-xs text-gray-500">{formattedDate}</span>}
        avatarProps={{
          src: photo || userPlaceholder,
          fallback: <img src={userPlaceholder} alt="default user" />
        }}
      />
    </div>
  );
}

