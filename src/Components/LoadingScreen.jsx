import { Card, Skeleton, CardBody } from '@heroui/react'
import React from 'react'

export default function LoadingScreen() {
  return (
    <div className="w-full flex flex-col items-center gap-6 py-6 px-4">
      {[1, 2, 3].map((item) => (
        <Card key={item} className="w-full max-w-2xl border-none shadow-sm bg-white/60" radius="lg">
          <CardBody className="p-5 flex flex-col gap-4">
            {/* Header Skeleton */}
            <div className="flex items-center gap-3">
              <Skeleton className="flex rounded-full w-12 h-12" />
              <div className="flex flex-col gap-2 flex-1">
                <Skeleton className="h-4 w-1/3 rounded-lg" />
                <Skeleton className="h-3 w-1/4 rounded-lg" />
              </div>
            </div>
            
            {/* Body Skeleton */}
            <div className="flex flex-col gap-3 py-2">
              <Skeleton className="h-4 w-full rounded-lg" />
              <Skeleton className="h-4 w-5/6 rounded-lg" />
              <Skeleton className="h-48 w-full rounded-xl mt-2" />
            </div>

            {/* Footer Skeleton */}
            <div className="flex gap-4 pt-2 border-t border-gray-100">
               <Skeleton className="h-8 w-16 rounded-full" />
               <Skeleton className="h-8 w-24 rounded-full" />
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  )
}

