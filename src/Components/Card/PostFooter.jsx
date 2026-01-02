import React from 'react'
import { Button } from "@heroui/react"

export default function PostFooter() {
  return (
    <div className="flex items-center gap-6 py-4 border-y border-gray-50 mt-4">
      <Button
        variant="light"
        color="danger"
        size="sm"
        className="font-medium gap-2"
        startContent={
          <svg
            className="w-5 h-5 fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"></path>
          </svg>
        }
      >
        Like
      </Button>
      <Button
        variant="light"
        color="primary"
        size="sm"
        className="font-medium gap-2"
        startContent={
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785c-.442.483.037 1.08.636.965a7.51 7.51 0 0 0 2.298-.765c.463-.234.991-.192 1.487-.047 1.135.33 2.336.517 3.58.517Z" />
          </svg>
        }
      >
        Comment
      </Button>
    </div>
  )
}

