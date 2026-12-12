"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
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

import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function VendorProfileSettingsPage() {
  const [name, setName] = useState("Restaurant Owner");
  const [businessName, setBusinessName] = useState("My Pizza Restaurant");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const email = "vendor@example.com";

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    toast.info("Profile update will be connected to the backend later.");
  };

  const handleCancel = () => {
    setName("Restaurant Owner");
    setBusinessName("My Pizza Restaurant");
    setImage(null);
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
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile preview"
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
                Optional. Choose an image from your device. Image hosting will
                be connected later.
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
                value={name}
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
                value={email}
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
                value={businessName}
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
            className="h-12 border-[#E5D5C8] px-6 text-[#73584D] hover:bg-orange-50"
          >
            <RotateCcw size={16} />
            Cancel
          </Button>

          <Button
            type="submit"
            className="h-12 bg-[#A92F26] px-7 text-white shadow-md shadow-red-950/10 hover:bg-[#87221D]"
          >
            <Save size={17} />
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
