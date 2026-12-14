"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import {
  Camera,
  UserRound,
  Mail,
  Save,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function CustomerProfileSettingsPage() {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const [nameOverride, setName] = useState<{
    userId: string;
    value: string;
  } | null>(null);
  const [previewOverride, setPreview] = useState<{
    userId: string;
    value: string;
  } | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const userId = user?.id ?? "";
  const name =
    nameOverride?.userId === userId ? nameOverride.value : user?.name || "";
  const email = user?.email || "";
  const preview =
    previewOverride?.userId === userId
      ? previewOverride.value
      : user?.image || "";

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedImage = event.target.files?.[0];

    if (!selectedImage) return;

    if (!selectedImage.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (selectedImage.size > 10 * 1024 * 1024) {
      toast.error("Image size must be less than 10 MB.");
      event.target.value = "";
      return;
    }

    setSelectedImage(selectedImage);
    setPreview({ userId, value: URL.createObjectURL(selectedImage) });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || name.trim().length < 2) {
      toast.error("Name must be at least 2 characters long.");
      return;
    }

    setIsSaving(true);

    try {
      let imageUrl = user?.image || "";

      // Upload image if a new one was selected
      if (selectedImage) {
        const formData = new FormData();
        formData.append("image", selectedImage);

        const uploadResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/upload-image`,
          {
            method: "POST",
            body: formData,
          },
        );

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
          throw new Error(uploadResult.message || "Image upload failed.");
        }

        imageUrl = uploadResult.imageUrl;
      }

      // Update Better Auth user information
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: imageUrl || undefined,
      });

      if (error) {
        throw new Error(error.message || "Profile update failed.");
      }

      setName({ userId, value: name.trim() });
      setPreview({ userId, value: imageUrl });
      setSelectedImage(null);

      toast.success("Profile updated successfully.");
    } catch (error) {
      console.error("Profile update error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while updating your profile.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setName(null);
    setPreview(null);

    const fileInput = document.getElementById(
      "profileImage",
    ) as HTMLInputElement | null;

    if (fileInput) fileInput.value = "";

    toast.info("Changes discarded.");
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <UserRound size={17} />
          Account Management
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          Profile Settings
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#927D74]">
          Keep your personal information up to date.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Image */}
        <section className="rounded-2xl border border-[#F0E5DA] bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-[#F2E9E1] pb-5">
            <h3 className="font-heading text-xl font-bold text-[#351011]">
              Profile Photo
            </h3>

            <p className="mt-1 text-sm text-[#927D74]">
              Add a photo to personalize your account.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-orange-100 bg-[#FFF7ED]">
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile preview"
                  width={112}
                  height={112}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={42} className="text-[#C94B27]" />
              )}
            </div>

            <div>
              <label
                htmlFor="profileImage"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#EADFD5] bg-white px-4 text-sm font-semibold text-[#73584D] transition hover:bg-orange-50"
              >
                <Camera size={16} />
                Change Photo
              </label>

              <input
                id="profileImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />

              <p className="mt-2 text-xs leading-5 text-[#A18D82]">
                Optional. JPG, PNG, or other image formats up to 10 MB.
              </p>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className="space-y-6 rounded-2xl border border-[#F0E5DA] bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-[#F2E9E1] pb-5">
            <h3 className="font-heading text-xl font-bold text-[#351011]">
              Personal Information
            </h3>

            <p className="mt-1 text-sm text-[#927D74]">
              Manage your account information.
            </p>
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-semibold text-[#51342D]"
            >
              Full Name <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <UserRound
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />

              <input
                id="name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(event) =>
                  setName({ userId, value: event.target.value })
                }
                placeholder="Enter your full name"
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-11 pr-4 text-sm text-[#351011] outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-semibold text-[#51342D]"
            >
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />

              <input
                id="email"
                type="email"
                value={email}
                readOnly
                className="h-12 w-full cursor-not-allowed rounded-xl border border-[#EADFD5] bg-[#F8F4F0] pl-11 pr-4 text-sm text-[#927D74] outline-none"
              />
            </div>

            <p className="text-xs text-[#A18D82]">
              Your registered email address cannot be changed here.
            </p>
          </div>
        </section>

        {/* Security Notice */}
        <section className="flex gap-3 rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
          <ShieldCheck size={22} className="mt-0.5 shrink-0 text-[#C94B27]" />

          <div>
            <h4 className="text-sm font-bold text-[#6B2118]">
              Account Security
            </h4>

            <p className="mt-1 text-sm leading-6 text-[#927D74]">
              Your account role is managed securely by PizzaHub. You cannot
              change your account role through profile settings.
            </p>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#EADFD5] pt-5 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="h-12 border-[#E5D5C8] px-6 text-[#73584D] hover:bg-orange-50"
          >
            <RotateCcw size={16} />
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isSaving || isPending}
            className="h-12 bg-[#A92F26] px-7 text-white shadow-md shadow-red-950/10 hover:bg-[#87221D]"
          >
            <Save size={17} />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
