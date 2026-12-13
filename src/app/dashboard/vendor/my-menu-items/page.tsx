"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import {
  Plus,
  Search,
  Pizza,
  MapPin,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock3,
  XCircle,
  PackageOpen,
} from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type ApprovalStatus = "Pending" | "Approved" | "Rejected";

interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  image: string;
  status: ApprovalStatus;
  available: boolean;
}

const categories = [
  "All Categories",
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const statusStyles: Record<ApprovalStatus, string> = {
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

export default function VendorMenuItemsPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Status");
  const [updatingItemId, setUpdatingItemId] = useState<string | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);
  const [itemToEdit, setItemToEdit] = useState<MenuItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [editForm, setEditForm] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    location: "",
  });

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Please sign in again.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/menu-items`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          },
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load menu items.");
        }

        const formattedItems: MenuItem[] = result.menuItems.map(
          (item: {
            _id: string;
            name: string;
            category: string;
            price: number;
            location: string;
            imageUrl: string;
            status: ApprovalStatus;
            isAvailable: boolean;
            description: string;
          }) => ({
            id: item._id,
            name: item.name,
            category: item.category,
            price: item.price,
            location: item.location,
            image: item.imageUrl,
            status: item.status,
            available: item.isAvailable,
            description: item.description,
          }),
        );

        setItems(formattedItems);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load menu items.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || item.category === category;

      const matchesStatus = status === "All Status" || item.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, search, category, status]);

  const summary = [
    {
      label: "Total Items",
      value: items.length,
      icon: Pizza,
      color: "bg-orange-100 text-orange-600",
    },
    {
      label: "Approved",
      value: items.filter((item) => item.status === "Approved").length,
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Pending Review",
      value: items.filter((item) => item.status === "Pending").length,
      icon: Clock3,
      color: "bg-amber-100 text-amber-600",
    },
    {
      label: "Rejected",
      value: items.filter((item) => item.status === "Rejected").length,
      icon: XCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  const toggleAvailability = async (id: string) => {
    try {
      setUpdatingItemId(id);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/menu-items/${id}/availability`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update availability.");
      }

      setItems((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, available: result.isAvailable } : item,
        ),
      );

      toast.success("Availability updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setUpdatingItemId(null);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      setDeletingItemId(id);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/menu-items/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete menu item.");
      }

      setItems((previous) => previous.filter((item) => item.id !== id));

      setItemToDelete(null);

      toast.success("Menu item deleted successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setDeletingItemId(null);
    }
  };

  const handleEdit = (item: MenuItem) => {
    setItemToEdit(item);

    setEditForm({
      name: item.name,
      category: item.category,
      description: item.description,
      price: String(item.price),
      location: item.location,
    });
  };

  const handleUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!itemToEdit) return;

    try {
      setIsSaving(true);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/menu-items/${itemToEdit.id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editForm),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update menu item.");
      }

      setItems((previous) =>
        previous.map((item) =>
          item.id === itemToEdit.id
            ? {
                ...item,
                ...editForm,
                price: Number(editForm.price),
              }
            : item,
        ),
      );

      setItemToEdit(null);
      toast.success("Menu item updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
            <Pizza size={17} />
            Menu Management
          </div>

          <h2 className="font-heading text-3xl font-bold text-[#351011]">
            My Menu Items
          </h2>

          <p className="mt-2 text-sm text-[#927D74]">
            Manage your delicious creations and their availability.
          </p>
        </div>

        <Link
          href="/dashboard/vendor/add-menu-item"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#8E261F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md"
        >
          <Plus size={17} />
          Add Menu Item
        </Link>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {summary.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-[#927D74]">
                  {stat.label}
                </p>

                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="mt-3 font-heading text-3xl font-bold text-[#351011]">
                {stat.value}
              </h3>
            </div>
          );
        })}
      </section>

      {/* Search and Filters */}
      <section className="rounded-2xl border border-[#F0E5DA] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search menu items..."
              className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-11 pr-4 text-sm outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-12 rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#6B5147] outline-none focus:border-[#C94B27] lg:w-60"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="h-12 rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#6B5147] outline-none focus:border-[#C94B27] lg:w-44"
          >
            <option value="All Status">All Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </section>

      {/* Menu Items */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-heading text-xl font-bold text-[#351011]">
              Your Menu
            </h3>
            <p className="mt-1 text-sm text-[#927D74]">
              Showing {filteredItems.length} of {items.length} items
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-[#F0E5DA] bg-white">
            <p className="text-sm font-medium text-[#927D74]">
              Loading your menu items...
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#EADFD5] bg-white px-5 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
              <PackageOpen size={30} />
            </div>

            <h3 className="mt-4 font-heading text-xl font-bold text-[#351011]">
              No menu items found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#927D74]">
              Try changing your search or filters, or add a new menu item.
            </p>

            <Link
              href="/dashboard/vendor/add-menu-item"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C94B27] hover:text-[#87221D]"
            >
              <Plus size={17} />
              Add Menu Item
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#6B2118]/5"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#FFF7ED]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    loader={({ src, width, quality }) => {
                      const url = new URL(src);
                      url.searchParams.set("w", String(width));
                      if (quality) url.searchParams.set("q", String(quality));
                      return url.toString();
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span
                    className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#C94B27]">
                        {item.category}
                      </p>

                      <h3 className="mt-1 truncate font-heading text-lg font-bold text-[#351011]">
                        {item.name}
                      </h3>
                    </div>

                    <p className="shrink-0 font-heading text-lg font-bold text-[#A92F26]">
                      ৳{item.price}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-xs text-[#927D74]">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>

                  {/* Availability */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#F2E9E1] pt-4">
                    <div>
                      <p className="text-sm font-semibold text-[#51342D]">
                        Availability
                      </p>

                      <p className="mt-0.5 text-xs text-[#A18D82]">
                        {item.available ? "Available" : "Unavailable"}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleAvailability(item.id)}
                      disabled={
                        item.status !== "Approved" || updatingItemId === item.id
                      }
                      aria-label={`Toggle availability for ${item.name}`}
                      className={`relative h-6 w-11 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                        item.available && item.status === "Approved"
                          ? "bg-emerald-500"
                          : "bg-[#D8CCC3]"
                      }`}
                    >
                      <span
                        className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition-all ${
                          item.available && item.status === "Approved"
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#EADFD5] py-2.5 text-sm font-semibold text-[#73584D] transition hover:bg-orange-50"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => setItemToDelete(item)}
                      disabled={deletingItemId === item.id}
                      className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="text-center text-xs text-[#A18D82]">
        Your menu items are synced with your database.
      </p>

      {/* Edit Menu Item Dialog */}
      {itemToEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#F0E5DA] bg-[#FFFCF9] p-6 shadow-2xl sm:p-8">
            <div className="mb-6">
              <p className="text-sm font-semibold text-[#C94B27]">
                Menu Management
              </p>

              <h3 className="mt-1 font-heading text-2xl font-bold text-[#351011]">
                Edit Menu Item
              </h3>

              <p className="mt-2 text-sm text-[#927D74]">
                Update your menu item&apos;s information below.
              </p>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51342D]">
                  Item Name
                </label>
                <input
                  required
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-[#EADFD5] bg-white px-4 text-sm outline-none focus:border-[#C94B27]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51342D]">
                  Category
                </label>
                <select
                  required
                  value={editForm.category}
                  onChange={(e) =>
                    setEditForm({ ...editForm, category: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-[#EADFD5] bg-white px-4 text-sm outline-none focus:border-[#C94B27]"
                >
                  {categories.slice(1).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51342D]">
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#EADFD5] bg-white px-4 py-3 text-sm outline-none focus:border-[#C94B27]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#51342D]">
                    Price (৳)
                  </label>
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#EADFD5] bg-white px-4 text-sm outline-none focus:border-[#C94B27]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#51342D]">
                    Location
                  </label>
                  <input
                    required
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm({ ...editForm, location: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#EADFD5] bg-white px-4 text-sm outline-none focus:border-[#C94B27]"
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setItemToEdit(null)}
                  disabled={isSaving}
                  className="rounded-xl border border-[#EADFD5] px-5 py-3 text-sm font-semibold text-[#73584D] transition hover:bg-orange-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-xl bg-[#C94B27] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A93620] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSaving ? "Saving Changes..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!itemToDelete}
        onOpenChange={(open) => {
          if (!open) setItemToDelete(null);
        }}
      >
        <AlertDialogContent className="border-[#F0E5DA] bg-[#FFFCF9] sm:rounded-2xl">
          <AlertDialogHeader>
            <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <Trash2 size={22} />
            </div>

            <AlertDialogTitle className="font-heading text-xl font-bold text-[#351011]">
              Delete Menu Item?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-sm leading-6 text-[#927D74]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#351011]">
                {itemToDelete?.name}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-3">
            <AlertDialogCancel className="rounded-xl border-[#EADFD5]">
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={() => {
                if (itemToDelete) {
                  deleteItem(itemToDelete.id);
                }
              }}
              className="rounded-xl bg-[#C94B27] text-white hover:bg-[#A93620]"
            >
              Delete Item
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
