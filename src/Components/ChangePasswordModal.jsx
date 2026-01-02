import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, useDisclosure } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ChangePassword from "../Services/ChangePassword";
import { useState } from "react";

const schema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
});

export default function ChangePasswordModal({ isOpen, onOpenChange }) {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    const res = await ChangePassword(data);
    setLoading(false);
    if (res.error) {
      setError(res.error);
    } else {
      reset();
      onOpenChange(false);
      alert("Password changed successfully!");
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader>Change Password</ModalHeader>
            <ModalBody>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Current Password"
                  type="password"
                  {...register("password")}
                  isInvalid={!!errors.password}
                  errorMessage={errors.password?.message}
                />
                <Input
                  label="New Password"
                  type="password"
                  {...register("newPassword")}
                  isInvalid={!!errors.newPassword}
                  errorMessage={errors.newPassword?.message}
                />
                {error && <p className="text-red-500 text-sm">{error.message || "An error occurred"}</p>}
              </form>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Cancel
              </Button>
              <Button color="primary" isLoading={loading} onPress={handleSubmit(onSubmit)}>
                Change
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
