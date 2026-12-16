"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import {
  ArrowLeft,
  ImagePlus,
  Pizza,
  Plus,
  UploadCloud,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

export default function AddMenuItemPage() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  // Handle image selection
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedImage = event.target.files?.[0];

    if (!selectedImage) return;

    // Validate image type
    if (!selectedImage.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    // Validate image size (5 MB maximum)
    if (selectedImage.size > MAX_IMAGE_SIZE) {
      toast.error("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  // Remove selected image
  const removeImage = () => {
    setImage(null);
    setPreview("");

    const imageInput = document.getElementById(
      "itemImage",
    ) as HTMLInputElement | null;

    if (imageInput) {
      imageInput.value = "";
    }
  };

  // Upload image to ImgBB
  const handleImageUpload = async (file: File, token: string) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/upload-image`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Image upload failed.");
    }

    return result.imageUrl as string;
  };

  // Submit menu item
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (!image) {
      toast.error("Please select an item image.");
      return;
    }

    try {
      setIsUploading(true);

      // Get JWT token
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in again.");
      }

      // Upload image to ImgBB
      const imageUrl = await handleImageUpload(image, tokenData.token);

      // Prepare menu item data
      const menuItemData = {
        name: String(formData.get("name") ?? ""),
        category: String(formData.get("category") ?? ""),
        description: String(formData.get("description") ?? ""),
        price: String(formData.get("price") ?? ""),
        location: String(formData.get("location") ?? ""),
        imageUrl,
      };

      // Send menu item to Express backend
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/menu-items`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify(menuItemData),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to create menu item.");
      }

      // Reset form after successful submission
      form.reset();
      removeImage();

      toast.success("Menu item submitted for approval!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7">
      {/* Page Heading */}
      <div>
        <Link
          href="/dashboard/vendor/my-menu-items"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#947B70] transition-colors hover:text-[#C94B27]"
        >
          <ArrowLeft size={17} />
          Back to My Menu Items
        </Link>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
              <Pizza size={17} />
              Menu Management
            </div>

            <h2 className="font-heading text-3xl font-bold text-[#351011]">
              Add New Menu Item
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#927D74]">
              Give your delicious creation a place on your restaurant menu.
            </p>
          </div>

          <div className="w-fit rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold text-[#B45309]">
            New items require admin approval
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          {/* Item Information */}
          <section className="space-y-6 rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm sm:p-7">
            <div className="border-b border-[#F2E9E1] pb-4">
              <h3 className="font-heading text-xl font-bold text-[#351011]">
                Item Information
              </h3>
              <p className="mt-1 text-sm text-[#A18D82]">
                Enter the basic details of your menu item.
              </p>
            </div>

            {/* Item Name */}
            <div className="space-y-2">
              <label
                htmlFor="itemName"
                className="text-sm font-semibold text-[#51342D]"
              >
                Item Name <span className="text-red-500">*</span>
              </label>

              <input
                id="itemName"
                name="name"
                type="text"
                placeholder="e.g. Classic Margherita Pizza"
                required
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#351011] outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label
                htmlFor="category"
                className="text-sm font-semibold text-[#51342D]"
              >
                Category <span className="text-red-500">*</span>
              </label>

              <select
                id="category"
                name="category"
                required
                defaultValue=""
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#6B5147] outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              >
                <option value="" disabled>
                  Select a category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label
                htmlFor="description"
                className="text-sm font-semibold text-[#51342D]"
              >
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                id="description"
                name="description"
                rows={5}
                required
                placeholder="Describe your item, its ingredients, flavors, and what makes it special..."
                className="w-full resize-y rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 py-3 text-sm text-[#351011] outline-none transition placeholder:text-[#B5A69D] focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>

            {/* Price */}
            <div className="space-y-2">
              <label
                htmlFor="price"
                className="text-sm font-semibold text-[#51342D]"
              >
                Price (৳) <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#A18D82]">
                  ৳
                </span>

                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  placeholder="450"
                  className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-10 pr-4 text-sm text-[#351011] outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label
                htmlFor="location"
                className="text-sm font-semibold text-[#51342D]"
              >
                Location (Area / City) <span className="text-red-500">*</span>
              </label>

              <input
                id="location"
                name="location"
                type="text"
                required
                placeholder="e.g. Dhanmondi, Dhaka"
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#351011] outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>
          </section>

          {/* Image Upload */}
          <aside className="h-fit space-y-5 rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#351011]">
                Item Image
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#A18D82]">
                Upload an attractive image of your menu item.
              </p>
            </div>

            <label
              htmlFor="itemImage"
              className="group flex min-h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#EAD4C4] bg-[#FFFAF5] text-center transition hover:border-[#C94B27] hover:bg-orange-50/50"
            >
              {preview ? (
                <div className="relative w-full">
                  <Image
                    src={preview}
                    alt="Selected menu item preview"
                    width={640}
                    height={256}
                    unoptimized
                    className="h-64 w-full object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#351011]">
                      Change Image
                    </span>
                  </div>
                </div>
              ) : (
                <div className="px-5 py-8">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-orange-100 text-[#C94B27] transition group-hover:scale-105">
                    <ImagePlus size={30} />
                  </div>

                  <p className="mt-5 font-semibold text-[#51342D]">
                    Click to upload image
                  </p>

                  <p className="mt-2 text-xs text-[#A18D82]">
                    Select an image from your device
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#A15A3A] shadow-sm">
                    <UploadCloud size={15} />
                    Choose File
                  </div>
                </div>
              )}
            </label>

            <input
              id="itemImage"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />

            {image && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#FFF7ED] p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#51342D]">
                    {image.name}
                  </p>
                  <p className="mt-1 text-xs text-[#A18D82]">
                    {(image.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                <button
                  type="button"
                  onClick={removeImage}
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-100"
                  aria-label="Remove selected image"
                >
                  <X size={17} />
                </button>
              </div>
            )}

            <p className="text-xs leading-5 text-[#A18D82]">
              An item image is required. Maximum image size: 5 MB. Your image
              will be uploaded before the menu item is saved.
            </p>
          </aside>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#EADFD5] pt-5 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            disabled={isUploading}
            className="h-12 border-[#E5D5C8] px-6 text-[#73584D] hover:bg-orange-50"
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isUploading}
            className="h-12 bg-[#A92F26] px-7 text-white shadow-md shadow-red-950/10 hover:bg-[#87221D]"
          >
            <Plus size={17} />
            {isUploading ? "Uploading Image..." : "Save Menu Item"}
          </Button>
        </div>
      </form>
    </div>
  );
}
