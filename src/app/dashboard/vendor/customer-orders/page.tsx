"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
  Search,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  MapPin,
  CalendarDays,
  MessageSquareText,
  UserRound,
  Pizza,
  PackageCheck,
  RefreshCw,
  Inbox,
} from "lucide-react";

type OrderStatus = "Pending" | "Accepted" | "Rejected";

interface Order {
  _id: string;
  customerId: string;
  customerEmail: string;
  vendorId: string;
  menuItemId: string;
  menuItem: {
    name: string;
    category: string;
    price: number;
    imageUrl: string;
  };
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: OrderStatus;
  createdAt: string;
}

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
  Accepted: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
};

export default function VendorCustomerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  const [confirmAction, setConfirmAction] = useState<{
    orderId: string;
    status: "Accepted" | "Rejected";
  } | null>(null);

  const fetchVendorOrders = useCallback(async () => {
    try {
      setIsLoading(true);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to view your orders.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/orders`,
        {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to retrieve vendor orders.");
      }

      setOrders(result.orders || []);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching orders.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchVendorOrders();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchVendorOrders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        order.customerEmail.toLowerCase().includes(searchTerm) ||
        order.menuItem.name.toLowerCase().includes(searchTerm) ||
        order.menuItem.category.toLowerCase().includes(searchTerm);

      const matchesStatus =
        selectedStatus === "All Status" || order.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;
  const acceptedOrders = orders.filter(
    (order) => order.status === "Accepted",
  ).length;
  const rejectedOrders = orders.filter(
    (order) => order.status === "Rejected",
  ).length;

  const formatDate = (date: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatPrice = (price: number) => {
    return `৳${price.toLocaleString("en-BD")}`;
  };

  const updateOrderStatus = async (
    orderId: string,
    status: "Accepted" | "Rejected",
  ) => {
    try {
      setUpdatingOrderId(orderId);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to continue.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update order status.");
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId ? { ...order, status } : order,
        ),
      );

      setConfirmAction(null);

      toast.success(result.message);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="min-h-screen space-y-8 bg-[#FFF9F2] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
            <ShoppingBag size={16} />
            ORDER MANAGEMENT
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#351011] sm:text-3xl">
            Customer Orders
          </h1>

          <p className="mt-2 text-sm text-[#927D74]">
            Keep track of customer requests and manage incoming orders.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchVendorOrders}
          disabled={isLoading}
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-[#EAD9CA] bg-white px-4 py-2.5 text-sm font-semibold text-[#711D1D] transition hover:bg-[#FFF0E6] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
          Refresh Orders
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#F0DFD0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-[#FFF0E6] p-3 text-[#C94B27]">
              <ShoppingBag size={21} />
            </div>
            <span className="text-xs font-medium text-[#927D74]">
              All orders
            </span>
          </div>
          <p className="mt-5 text-3xl font-bold text-[#351011]">
            {totalOrders}
          </p>
          <p className="mt-1 text-sm text-[#927D74]">Total Orders</p>
        </div>

        <div className="rounded-2xl border border-[#F0DFD0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Clock3 size={21} />
            </div>
            <span className="text-xs font-medium text-[#927D74]">
              Needs attention
            </span>
          </div>
          <p className="mt-5 text-3xl font-bold text-[#351011]">
            {pendingOrders}
          </p>
          <p className="mt-1 text-sm text-[#927D74]">Pending Orders</p>
        </div>

        <div className="rounded-2xl border border-[#F0DFD0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <CheckCircle2 size={21} />
            </div>
            <span className="text-xs font-medium text-[#927D74]">
              Confirmed
            </span>
          </div>
          <p className="mt-5 text-3xl font-bold text-[#351011]">
            {acceptedOrders}
          </p>
          <p className="mt-1 text-sm text-[#927D74]">Accepted Orders</p>
        </div>

        <div className="rounded-2xl border border-[#F0DFD0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <XCircle size={21} />
            </div>
            <span className="text-xs font-medium text-[#927D74]">Declined</span>
          </div>
          <p className="mt-5 text-3xl font-bold text-[#351011]">
            {rejectedOrders}
          </p>
          <p className="mt-1 text-sm text-[#927D74]">Rejected Orders</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="rounded-2xl border border-[#F0DFD0] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute top-1/2 left-4 -translate-y-1/2 text-[#927D74]"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by customer email or pizza..."
              className="w-full rounded-xl border border-[#EAD9CA] bg-[#FFFCF8] py-3 pr-4 pl-11 text-sm text-[#351011] outline-none transition placeholder:text-[#B5A49A] focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            className="rounded-xl border border-[#EAD9CA] bg-[#FFFCF8] px-4 py-3 text-sm font-medium text-[#711D1D] outline-none focus:border-[#C94B27]"
          >
            <option>All Status</option>
            <option>Pending</option>
            <option>Accepted</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#351011]">Order Requests</h2>
          <span className="rounded-full bg-[#FFF0E6] px-3 py-1 text-xs font-semibold text-[#C94B27]">
            {filteredOrders.length}{" "}
            {filteredOrders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F0DFD0] bg-white py-20 text-center">
            <RefreshCw size={30} className="animate-spin text-[#C94B27]" />
            <p className="mt-4 font-semibold text-[#351011]">
              Loading orders...
            </p>
            <p className="mt-1 text-sm text-[#927D74]">
              Please wait while we retrieve your orders.
            </p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#EAD9CA] bg-white px-5 py-20 text-center">
            <div className="rounded-2xl bg-[#FFF0E6] p-4 text-[#C94B27]">
              <Inbox size={32} />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#351011]">
              {orders.length === 0 ? "No orders yet" : "No matching orders"}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#927D74]">
              {orders.length === 0
                ? "When customers place orders from your menu, their requests will appear here."
                : "Try changing your search or selecting a different order status."}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order._id}
              className="overflow-hidden rounded-2xl border border-[#F0DFD0] bg-white shadow-sm transition hover:shadow-md"
            >
              {/* Order Header */}
              <div className="flex flex-col justify-between gap-3 border-b border-[#F5EAE0] bg-[#FFFCF8] px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#927D74]">ORDER ID</p>
                  <p className="mt-1 text-sm font-bold text-[#711D1D]">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}
                  >
                    {order.status === "Pending" && <Clock3 size={13} />}
                    {order.status === "Accepted" && <CheckCircle2 size={13} />}
                    {order.status === "Rejected" && <XCircle size={13} />}
                    {order.status}
                  </span>

                  <span className="text-xs text-[#927D74]">
                    Requested {formatDate(order.createdAt)}
                  </span>
                </div>
              </div>

              {/* Order Body */}
              <div className="grid gap-6 p-5 lg:grid-cols-[1.2fr_1fr]">
                {/* Customer and Pizza Details */}
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#FFF0E6] text-[#C94B27]">
                      <UserRound size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#927D74]">Customer</p>
                      <p className="truncate text-sm font-semibold text-[#351011]">
                        {order.customerEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-xl bg-[#FFFCF8] p-3">
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-[#F5EAE0]">
                      <Image
                        src={order.menuItem.imageUrl}
                        alt={order.menuItem.name}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <div className="mb-1 flex items-center gap-1.5 text-xs text-[#C94B27]">
                        <Pizza size={13} />
                        {order.menuItem.category}
                      </div>
                      <h3 className="font-bold text-[#351011]">
                        {order.menuItem.name}
                      </h3>
                      <p className="mt-2 text-sm font-bold text-[#711D1D]">
                        {formatPrice(order.menuItem.price)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#FFF0E6] p-2 text-[#C94B27]">
                      <CalendarDays size={17} />
                    </div>
                    <div>
                      <p className="text-xs text-[#927D74]">Delivery Date</p>
                      <p className="mt-1 text-sm font-semibold text-[#351011]">
                        {formatDate(order.deliveryDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#FFF0E6] p-2 text-[#C94B27]">
                      <MapPin size={17} />
                    </div>
                    <div>
                      <p className="text-xs text-[#927D74]">Delivery Address</p>
                      <p className="mt-1 text-sm leading-relaxed font-medium text-[#351011]">
                        {order.deliveryAddress}
                      </p>
                    </div>
                  </div>

                  {order.message && (
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-[#FFF0E6] p-2 text-[#C94B27]">
                        <MessageSquareText size={17} />
                      </div>
                      <div>
                        <p className="text-xs text-[#927D74]">
                          Customer Message
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#351011]">
                          {order.message}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Footer */}
              <div className="flex flex-col justify-between gap-3 border-t border-[#F5EAE0] px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs text-[#927D74]">Order Total</p>
                  <p className="text-xl font-bold text-[#711D1D]">
                    {formatPrice(order.menuItem.price)}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 sm:items-end">
                  {order.status === "Pending" ? (
                    confirmAction?.orderId === order._id ? (
                      <div className="flex flex-col gap-2 sm:items-end">
                        <p className="text-sm font-medium text-[#711D1D]">
                          Confirm {confirmAction.status.toLowerCase()} this
                          order?
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmAction(null)}
                            disabled={updatingOrderId === order._id}
                            className="rounded-lg border border-[#EAD9CA] px-4 py-2 text-sm font-semibold text-[#711D1D] transition hover:bg-[#FFF0E6] disabled:opacity-50"
                          >
                            Cancel
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateOrderStatus(order._id, confirmAction.status)
                            }
                            disabled={updatingOrderId === order._id}
                            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
                              confirmAction.status === "Accepted"
                                ? "bg-emerald-600 hover:bg-emerald-700"
                                : "bg-red-600 hover:bg-red-700"
                            }`}
                          >
                            {updatingOrderId === order._id
                              ? "Updating..."
                              : `Confirm ${confirmAction.status}`}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              orderId: order._id,
                              status: "Accepted",
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                        >
                          <CheckCircle2 size={16} />
                          Accept
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              orderId: order._id,
                              status: "Rejected",
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </div>
                    )
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-[#927D74]">
                      <PackageCheck size={16} />
                      {order.status === "Accepted"
                        ? "You accepted this order"
                        : "You rejected this order"}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
