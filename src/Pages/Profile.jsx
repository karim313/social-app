import { Button, Card, CardBody, Avatar, Divider, useDisclosure, Spinner } from '@heroui/react';
import React, { useContext, useState } from 'react';
import useCustomQuery from '../Services/useCustomQuery';
import { AuthContext } from '../Context/AuthContext';
import GetUserPosts from '../Services/GetUserPosts';
import PostCard from '../Components/PostCard';
import ChangePasswordModal from '../Components/ChangePasswordModal';
import UploadPhotoModal from '../Components/UploadPhotoModal';
import LoadingScreen from '../Components/LoadingScreen';

export default function Profile() {
  const { userData, setUserData } = useContext(AuthContext);
  const { isOpen: isPassOpen, onOpen: onPassOpen, onOpenChange: onPassOpenChange } = useDisclosure();
  const { isOpen: isPhotoOpen, onOpen: onPhotoOpen, onOpenChange: onPhotoOpenChange } = useDisclosure();

  const userId = userData?.user._id;

  const { data: userPosts, isLoading: postsLoading } = useCustomQuery({
    queryKey: ['userPosts', userId],
    queryFn: () => GetUserPosts(userId),
    enabled: !!userId,
  });

  if (!userData) return <LoadingScreen />;

  const handlePhotoSuccess = (newPhotoUrl) => {
    setUserData({
      ...userData,
      user: { ...userData.user, photo: newPhotoUrl }
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Profile Header Card */}
      <Card className="shadow-lg border-none">
        <CardBody className="flex flex-col md:flex-row items-center gap-8 p-8">
          <div className="relative group">
            <Avatar
              src={userData.user.photo}
              className="w-32 h-32 md:w-40 md:h-40 border-4 border-white shadow-xl"
              isBordered
              color="primary"
            />
            <Button
              isIconOnly
              size="sm"
              variant="flat"
              color="primary"
              className="absolute bottom-2 right-2 rounded-full shadow-md"
              onPress={onPhotoOpen}
            >
              <i className="fa-solid fa-camera"></i>
            </Button>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800 mb-1">{userData.user.name}</h1>
            <p className="text-gray-500 mb-4">{userData.user.email}</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Button color="primary" variant="solid" onPress={onPhotoOpen}>
                Update Photo
              </Button>
              <Button color="default" variant="bordered" onPress={onPassOpen}>
                Change Password
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      <Divider />

      {/* User Posts Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-700 px-2">Your Recent Posts</h2>
        
        {postsLoading ? (
          <div className="flex justify-center p-12">
            <Spinner size="lg" label="Loading your posts..." />
          </div>
        ) : userPosts?.posts?.length > 0 ? (
          <div className="flex flex-col items-center gap-6">
            {userPosts.posts.map((post) => (
              <div key={post.id} className="w-full max-w-2xl">
                <PostCard post={post} commentLimit={1} />
              </div>
            ))}
          </div>
        ) : (

          <Card className="bg-white/50 border-dashed border-2">
            <CardBody className="text-center py-12 text-gray-400">
              No posts found. Start sharing your thoughts!
            </CardBody>
          </Card>
        )}
      </section>

      {/* Modals */}
      <ChangePasswordModal isOpen={isPassOpen} onOpenChange={onPassOpenChange} />
      <UploadPhotoModal 
        isOpen={isPhotoOpen} 
        onOpenChange={onPhotoOpenChange} 
        onUploadSuccess={handlePhotoSuccess} 
      />
    </div>
  );
}
