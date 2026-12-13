"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  Camera,
  UserRound,
  Store,
  Mail,
  Save,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default function VendorProfileSettingsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const imageInputRef = useRef<HTMLInputElement>(null);

  const user = session?.user;

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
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

    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const updatedName = name ?? user?.name ?? "";
    const updatedBusinessName = businessName ?? user?.businessName ?? "";

    if (!updatedName.trim() || !updatedBusinessName.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!user) {
      toast.error("Unable to load your account information.");
      return;
    }

    setIsSaving(true);

    try {
      let uploadedImageUrl = "";

      // Upload a new profile image if one was selected.
      if (image) {
        if (!API_BASE_URL) {
          toast.error("API URL is not configured.");
          return;
        }

        const formData = new FormData();
        formData.append("image", image);

        const uploadResponse = await fetch(`${API_BASE_URL}/api/upload-image`, {
          method: "POST",
          body: formData,
        });

        const uploadData = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadData.success || !uploadData.imageUrl) {
          throw new Error(uploadData.message || "Image upload failed.");
        }

        uploadedImageUrl = uploadData.imageUrl;
      }

      const updateData = await authClient.updateUser({
        name: updatedName.trim(),
        businessName: updatedBusinessName.trim(),
        ...(uploadedImageUrl ? { image: uploadedImageUrl } : {}),
      });

      if (updateData.error) {
        throw new Error(updateData.error.message || "Profile update failed.");
      }

      if (uploadedImageUrl) {
        setCurrentImage(uploadedImageUrl);
      }

      setImage(null);
      setPreview("");

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }

      toast.success("Your profile has been updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (!user) return;

    setName(null);
    setBusinessName(null);
    setCurrentImage(null);
    setImage(null);
    setPreview("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }

    toast.info("Changes discarded.");
  };

  if (isPending) {
    return (
      <div className="mx-auto w-full max-w-5xl rounded-2xl border border-[#F0E5DA] bg-white p-8 text-center text-sm text-[#927D74]">
        Loading your profile...
      </div>
    );
  }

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
          Manage your personal information and restaurant identity.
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
              Make your vendor profile recognizable.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-orange-100 bg-[#FFF7ED]">
              {preview || currentImage || user?.image ? (
                <Image
                  src={preview || currentImage || user?.image || ""}
                  alt="Profile photo"
                  fill
                  unoptimized
                  className="object-cover"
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
                ref={imageInputRef}
                id="profileImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />

              <p className="mt-2 text-xs leading-5 text-[#A18D82]">
                Optional. Choose an image from your device.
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
              Update your account and restaurant information.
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
                value={name ?? user?.name ?? ""}
                onChange={(event) => setName(event.target.value)}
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
                value={user?.email || ""}
                readOnly
                className="h-12 w-full cursor-not-allowed rounded-xl border border-[#EADFD5] bg-[#F8F4F0] pl-11 pr-4 text-sm text-[#927D74] outline-none"
              />
            </div>

            <p className="text-xs text-[#A18D82]">
              Your registered email address cannot be changed here.
            </p>
          </div>

          {/* Business Name */}
          <div className="space-y-2">
            <label
              htmlFor="businessName"
              className="text-sm font-semibold text-[#51342D]"
            >
              Restaurant / Business Name <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Store
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />

              <input
                id="businessName"
                type="text"
                required
                value={businessName ?? user?.businessName ?? ""}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder="Enter your restaurant name"
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-11 pr-4 text-sm text-[#351011] outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>
          </div>
        </section>

        {/* Account Security Notice */}
        <section className="flex gap-3 rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
          <ShieldCheck size={22} className="mt-0.5 shrink-0 text-[#C94B27]" />

          <div>
            <h4 className="text-sm font-bold text-[#6B2118]">
              Account Security
            </h4>

            <p className="mt-1 text-sm leading-6 text-[#927D74]">
              Your account role and subscription plan are managed securely by
              PizzaHub. They cannot be changed from profile settings.
            </p>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#EADFD5] pt-5 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isSaving}
            className="h-12 border-[#E5D5C8] px-6 text-[#73584D] hover:bg-orange-50"
          >
            <RotateCcw size={16} />
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isSaving}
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
