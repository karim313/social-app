import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure } from "@heroui/react";
import { useState } from "react";
import UploadPhoto from "../Services/UploadPhoto";

export default function UploadPhotoModal({ isOpen, onOpenChange, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("photo", file);
    
    const res = await UploadPhoto(formData);
    setLoading(false);
    
    if (res.error) {
      setError(res.error);
    } else {
      onUploadSuccess(res.user.photo);
      onOpenChange(false);
      setFile(null);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader>Upload Profile Photo</ModalHeader>
            <ModalBody>
              <div className="flex flex-col items-center space-y-4 p-4 border-2 border-dashed border-gray-300 rounded-lg">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="cursor-pointer bg-blue-50 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-100 transition"
                >
                  {file ? file.name : "Select Image"}
                </label>
                {file && (
                  <div className="text-sm text-gray-500">
                    Ready to upload: {file.name}
                  </div>
                )}
                {error && (
                  <p className="text-red-500 text-sm text-center">
                    {typeof error === 'string' ? error : (error.message || "Upload failed")}
                  </p>
                )}
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Cancel
              </Button>
              <Button color="primary" isLoading={loading} onPress={handleUpload} isDisabled={!file}>
                Upload
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
