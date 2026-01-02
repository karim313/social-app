import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import React from "react";
import DeleteCommentApi from "../Services/DeleteCommentApi";
import GetCommentsPost from "../Services/GetCommentsPost";
import UpdateCommentApi from "../Services/UpdateCommentApi";

export default function DropDownAction({commentId , callBack , setCommentUpdateValue , commentContent ,setUpdatingCommentId}) {
  async function deleteComment() {
    // console.log(commentId);
    
    let response = await DeleteCommentApi(commentId);
    
    if(response){
      await callBack();
    }
    console.log("done");
    
  }

  function editComment() {
    setCommentUpdateValue(commentContent);
    setUpdatingCommentId(commentId);
  }

  return (
    <>
      <Dropdown className="absolute top-4 right-1.5">
        <DropdownTrigger className="outline-none focus:outline-none focus:ring-0 focus-visible:ring-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>
        </DropdownTrigger>

        <DropdownMenu aria-label="Static Actions">
          <DropdownItem key="new"  onClick={editComment}>Edit</DropdownItem>
          <DropdownItem key="delete" className="text-danger" color="danger" onClick={deleteComment}>
            Delete
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </>
  );
}
