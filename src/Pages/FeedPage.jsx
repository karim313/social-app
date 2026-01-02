import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import useCustomQuery from "../Services/useCustomQuery";
import { Button, User, Card, CardBody } from "@heroui/react";
import GetAllPosts from "../Services/GetAllPosts";
import PostCard from "../Components/PostCard";
import LoadingScreen from "../Components/LoadingScreen";
import CreatePost from "../Components/Card/CreatePost";
import { AuthContext } from "../Context/AuthContext";

export default function FeedPage() {
  const { userData } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const { data: allPosts, isLoading, refetch } = useCustomQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await GetAllPosts();
      return response.posts;
    },
  });

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
        
        {/* Left Sidebar - Profile Summary */}
        <div className="hidden md:block w-1/4">
          <Card className="sticky top-24 border-none shadow-sm">
            <CardBody className="flex flex-col items-center py-6">
              <User
                name={userData?.user?.name || "User"}
                description={userData?.user?.email}
                avatarProps={{
                  src: userData?.user?.photo,
                  className: "w-20 h-20 text-large mb-2"
                }}
              />
              <Button 
                color="primary" 
                variant="flat" 
                className="w-full mt-4 font-semibold"
                onClick={() => navigate("/profile")}
              >
                View Profile
              </Button>
            </CardBody>
          </Card>
        </div>


        {/* Main Feed */}
        <div className="flex-1 flex flex-col items-center w-full">
          {/* Mobile Profile Button */}
          <div className="md:hidden w-full mb-4 px-2 max-w-2xl">
             <Button 
                color="primary" 
                variant="flat" 
                className="w-full font-semibold flex justify-between"
                onClick={() => navigate("/profile")}
              >
                Go to Profile
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </Button>
          </div>

          <div className="w-full max-w-2xl">
            <CreatePost callBack={refetch}/>
          </div>
          
          <div className="w-full max-w-2xl flex flex-col gap-6 mt-2">
            {allPosts?.length > 0 ? (
              allPosts.map((post) => (
                <PostCard key={post.id} post={post} commentLimit={1} />
              ))
            ) : (
              <div className="text-gray-500 text-center py-10">No posts available.</div>
            )}
          </div>
        </div>


        {/* Right Sidebar - Suggestions/Trending (Placeholder) */}
        <div className="hidden lg:block w-1/4">
            <Card className="border-none shadow-sm">
                <CardBody>
                    <h3 className="font-bold text-gray-700 mb-4">Trending Topics</h3>
                    <div className="flex flex-col gap-3">
                        <p className="text-primary text-sm font-medium hover:underline cursor-pointer">#ReactJS</p>
                        <p className="text-primary text-sm font-medium hover:underline cursor-pointer">#WebDev</p>
                        <p className="text-primary text-sm font-medium hover:underline cursor-pointer">#TailwindCSS</p>
                        <p className="text-primary text-sm font-medium hover:underline cursor-pointer">#HeroUI</p>
                    </div>
                </CardBody>
            </Card>
        </div>

      </div>
    </div>
  );
}

