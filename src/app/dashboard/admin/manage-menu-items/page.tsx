"use client";

import { useEffect, useMemo, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  Search,
  Pizza,
  MapPin,
  Store,
  Eye,
  Check,
  X,
  Trash2,
  Clock3,
  CheckCircle2,
  XCircle,
  PauseCircle,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

type ItemStatus = "Pending" | "Approved" | "Rejected" | "Inactive";

interface MenuItem {
  id: string;
  name: string;
  category: string;
  vendor: string;
  vendorEmail: string;
  location: string;
  price: number;
  image: string;
  status: ItemStatus;
  description: string;
}

const statusStyles: Record<ItemStatus, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-600",
  Inactive: "bg-gray-100 text-gray-600",
};

export default function ManageMenuItemsPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const fetchMenuItems = async () => {
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to continue.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/menu-items`,
        {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to retrieve menu items.");
      }

      const formattedItems: MenuItem[] = data.menuItems.map(
        (item: {
          _id: string;
          name: string;
          category: string;
          vendorName: string;
          vendorEmail: string;
          location: string;
          price: number;
          imageUrl: string;
          status: "Pending" | "Approved" | "Rejected";
          isAvailable: boolean;
          description: string;
        }) => ({
          id: item._id,
          name: item.name,
          category: item.category,
          vendor: item.vendorName,
          vendorEmail: item.vendorEmail,
          location: item.location,
          price: item.price,
          image: item.imageUrl,
          status:
            item.status === "Approved" && !item.isAvailable
              ? "Inactive"
              : item.status,
          description: item.description,
        }),
      );

      setItems(formattedItems);
    } catch (error) {
      console.error("Fetch menu items error:", error);

      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadMenuItems = async () => {
      await fetchMenuItems();
    };

    loadMenuItems();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(searchValue) ||
        item.vendor.toLowerCase().includes(searchValue) ||
        item.location.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All Status" || item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All Categories" || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [items, search, statusFilter, categoryFilter]);

  const updateItemStatus = async (id: string, status: ItemStatus) => {
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to continue.");
      }

      const currentItem = items.find((item) => item.id === id);

      if (!currentItem) {
        throw new Error("Menu item not found.");
      }

      let requestBody: {
        status?: string;
        isAvailable?: boolean;
      };

      if (currentItem.status === "Pending") {
        requestBody = { status };
      } else {
        requestBody = {
          isAvailable: status === "Approved",
        };
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/menu-items/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify(requestBody),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update menu item.");
      }

      setItems((previous) =>
        previous.map((item) => (item.id === id ? { ...item, status } : item)),
      );

      if (selectedItem?.id === id) {
        setSelectedItem((previous) =>
          previous ? { ...previous, status } : null,
        );
      }

      toast.success(`Menu item ${status.toLowerCase()} successfully.`);
    } catch (error) {
      console.error("Update menu item error:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to continue.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/menu-items/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to delete menu item.");
      }

      setItems((previous) => previous.filter((item) => item.id !== id));

      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }

      toast.success("Menu item deleted successfully.");
    } catch (error) {
      console.error("Delete menu item error:", error);

      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  };

  const pendingCount = items.filter((item) => item.status === "Pending").length;

  const approvedCount = items.filter(
    (item) => item.status === "Approved",
  ).length;

  const rejectedCount = items.filter(
    (item) => item.status === "Rejected",
  ).length;

  const stats = [
    {
      label: "Total Items",
      value: items.length,
      icon: Pizza,
      style: "bg-orange-100 text-orange-600",
    },
    {
      label: "Pending Review",
      value: pendingCount,
      icon: Clock3,
      style: "bg-amber-100 text-amber-600",
    },
    {
      label: "Approved Items",
      value: approvedCount,
      icon: CheckCircle2,
      style: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Rejected Items",
      value: rejectedCount,
      icon: XCircle,
      style: "bg-red-100 text-red-600",
    },
  ];

  const categories = [
    "All Categories",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty / Gourmet Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <p className="text-sm font-medium text-[#927D74]">
          Loading menu items...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <Pizza size={17} />
          Platform Management
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          Manage Menu Items
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#927D74]">
          Review vendor submissions, manage published items, and keep the
          PizzaHub menu organized.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((stat) => {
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
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${stat.style}`}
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

      {/* Menu Items */}
      <section className="overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm">
        <div className="border-b border-[#F2E9E1] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#351011]">
                Submitted Menu Items
              </h3>
              <p className="mt-1 text-sm text-[#927D74]">
                Review and manage all vendor menu submissions.
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#C94B27]">
              {filteredItems.length} items found
            </span>
          </div>

          {/* Search and Filters */}
          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_190px_220px]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search item, vendor, or location..."
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-11 pr-4 text-sm outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-10 pr-3 text-sm text-[#6B5147] outline-none focus:border-[#C94B27]"
              >
                <option>All Status</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Rejected</option>
                <option>Inactive</option>
              </select>
            </div>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-12 rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#6B5147] outline-none focus:border-[#C94B27]"
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-212.5 text-left">
            <thead className="bg-[#FFFAF5]">
              <tr className="text-xs font-semibold uppercase tracking-wider text-[#927D74]">
                <th className="px-6 py-4">Menu Item</th>
                <th className="px-6 py-4">Vendor</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F2E9E1]">
              {filteredItems.map((item) => (
                <tr key={item.id} className="transition hover:bg-[#FFFCF9]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={56}
                        height={56}
                        className="size-14 rounded-xl border border-[#F0E5DA] object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#351011]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-[#A18D82]">
                          {item.category}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#A18D82]">
                          <MapPin size={12} />
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#73584D]">
                    {item.vendor}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-[#351011]">
                    ৳{item.price}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        aria-label={`View ${item.name}`}
                        className="flex size-9 items-center justify-center rounded-lg border border-[#EADFD5] text-[#73584D] transition hover:bg-orange-50 hover:text-[#C94B27]"
                      >
                        <Eye size={16} />
                      </button>

                      {item.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              updateItemStatus(item.id, "Approved")
                            }
                            aria-label={`Approve ${item.name}`}
                            className="flex size-9 items-center justify-center rounded-lg border border-emerald-200 text-emerald-700 transition hover:bg-emerald-50"
                          >
                            <Check size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateItemStatus(item.id, "Rejected")
                            }
                            aria-label={`Reject ${item.name}`}
                            className="flex size-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}

                      {item.status === "Approved" && (
                        <button
                          type="button"
                          onClick={() => updateItemStatus(item.id, "Inactive")}
                          aria-label={`Deactivate ${item.name}`}
                          className="flex size-9 items-center justify-center rounded-lg border border-amber-200 text-amber-700 transition hover:bg-amber-50"
                        >
                          <PauseCircle size={16} />
                        </button>
                      )}

                      {item.status === "Inactive" && (
                        <button
                          type="button"
                          onClick={() => updateItemStatus(item.id, "Approved")}
                          aria-label={`Activate ${item.name}`}
                          className="flex size-9 items-center justify-center rounded-lg border border-emerald-200 text-emerald-700 transition hover:bg-emerald-50"
                        >
                          <CheckCircle2 size={16} />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => deleteItem(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="flex size-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 p-4 md:hidden">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#F0E5DA] p-4"
            >
              <div className="flex gap-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-[#351011]">{item.name}</h4>
                  <p className="mt-1 text-xs text-[#A18D82]">{item.vendor}</p>
                  <p className="mt-1 text-sm font-semibold text-[#C94B27]">
                    ৳{item.price}
                  </p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#F2E9E1] pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#EADFD5] text-xs font-semibold text-[#73584D]"
                >
                  <Eye size={14} />
                  Details
                </button>

                {item.status === "Pending" && (
                  <>
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, "Approved")}
                      className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-50 text-xs font-semibold text-emerald-700"
                    >
                      <Check size={14} />
                      Approve
                    </button>

                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, "Rejected")}
                      className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-50 text-xs font-semibold text-red-600"
                    >
                      <X size={14} />
                      Reject
                    </button>
                  </>
                )}

                {item.status === "Approved" && (
                  <button
                    type="button"
                    onClick={() => updateItemStatus(item.id, "Inactive")}
                    className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-50 text-xs font-semibold text-amber-700"
                  >
                    <PauseCircle size={14} />
                    Deactivate
                  </button>
                )}

                {item.status === "Inactive" && (
                  <button
                    type="button"
                    onClick={() => updateItemStatus(item.id, "Approved")}
                    className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-50 text-xs font-semibold text-emerald-700"
                  >
                    <CheckCircle2 size={14} />
                    Activate
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="flex size-9 items-center justify-center rounded-lg border border-red-200 text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
              <Pizza size={27} />
            </div>
            <h4 className="mt-4 font-heading text-lg font-bold text-[#351011]">
              No menu items found
            </h4>
            <p className="mt-1 text-sm text-[#927D74]">
              Try another search term or change your filters.
            </p>
          </div>
        )}
      </section>

      {/* Item Details Dialog */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="item-dialog-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-52">
              <Image
                src={selectedItem.image}
                alt={selectedItem.name}
                width={700}
                height={400}
                className="size-full object-cover"
              />
              <button
                type="button"
                aria-label="Close item details"
                onClick={() => setSelectedItem(null)}
                className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#351011] shadow-sm"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#C94B27]">
                    {selectedItem.category}
                  </p>
                  <h3
                    id="item-dialog-title"
                    className="mt-1 font-heading text-2xl font-bold text-[#351011]"
                  >
                    {selectedItem.name}
                  </h3>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedItem.status]}`}
                >
                  {selectedItem.status}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#927D74]">
                {selectedItem.description}
              </p>

              <div className="mt-5 space-y-3 rounded-xl bg-[#FFFAF5] p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#927D74]">
                    <Store size={15} />
                    Vendor
                  </span>
                  <span className="font-semibold text-[#351011]">
                    {selectedItem.vendor}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#927D74]">
                    <MapPin size={15} />
                    Location
                  </span>
                  <span className="font-semibold text-[#351011]">
                    {selectedItem.location}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#927D74]">Price</span>
                  <span className="font-bold text-[#C94B27]">
                    ৳{selectedItem.price}
                  </span>
                </div>
              </div>

              {selectedItem.status === "Pending" && (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      updateItemStatus(selectedItem.id, "Approved")
                    }
                    className="flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <Check size={17} />
                    Approve Item
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateItemStatus(selectedItem.id, "Rejected")
                    }
                    className="flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-semibold text-white transition hover:bg-red-700"
                  >
                    <X size={17} />
                    Reject Item
                  </button>
                </div>
              )}

              {selectedItem.status === "Approved" && (
                <button
                  type="button"
                  onClick={() => updateItemStatus(selectedItem.id, "Inactive")}
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-50 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                >
                  <PauseCircle size={17} />
                  Deactivate Item
                </button>
              )}

              {selectedItem.status === "Inactive" && (
                <button
                  type="button"
                  onClick={() => updateItemStatus(selectedItem.id, "Approved")}
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-50 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <CheckCircle2 size={17} />
                  Activate Item
                </button>
              )}

              <button
                type="button"
                onClick={() => deleteItem(selectedItem.id)}
                className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Menu Item
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-[#A18D82]">
        Menu item information is synced with the PizzaHub database.
      </p>
    </div>
  );
}
