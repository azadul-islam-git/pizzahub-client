"use client";

import { useEffect, useMemo, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  Search,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Store,
  Eye,
  X,
  Ban,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

type OrderStatus = "Pending" | "Accepted" | "Rejected" | "Cancelled";

interface Order {
  _id: string;
  menuItem: {
    name: string;
    category: string;
    price: number;
    imageUrl: string;
  };
  vendorEmail: string;
  deliveryDate: string;
  deliveryAddress: string;
  createdAt: string;
  status: OrderStatus;
  message: string;
}

const statusStyles: Record<OrderStatus, string> = {
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  Accepted: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-red-50 text-red-700",
  Cancelled: "border-gray-200 bg-gray-100 text-gray-600",
};

export default function CustomerMyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(
    null,
  );
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const { data: session, isPending: sessionLoading } = authClient.useSession();

  useEffect(() => {
    if (sessionLoading) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setFetchError("");

        if (!session?.user) {
          setFetchError("Please sign in to view your orders.");
          return;
        }

        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication failed. Please sign in again.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/customer/orders`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to retrieve orders.");
        }

        setOrders(result.orders || []);
      } catch (error) {
        setFetchError(
          error instanceof Error
            ? error.message
            : "Something went wrong while retrieving your orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session, sessionLoading]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        order.menuItem.name.toLowerCase().includes(searchValue) ||
        order.vendorEmail.toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "All Status" || order.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  const summary = [
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-orange-100 text-orange-600",
    },
    {
      label: "Pending",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: Clock3,
      color: "bg-amber-100 text-amber-600",
    },
    {
      label: "Accepted",
      value: orders.filter((o) => o.status === "Accepted").length,
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Rejected / Cancelled",
      value: orders.filter(
        (o) => o.status === "Rejected" || o.status === "Cancelled",
      ).length,
      icon: XCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  const cancelOrder = async () => {
    if (!selectedOrder || selectedOrder.status !== "Pending") return;

    try {
      setCancellingOrderId(selectedOrder._id);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/customer/orders/${selectedOrder._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to cancel order.");
      }

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === selectedOrder._id
            ? { ...order, status: "Cancelled" }
            : order,
        ),
      );

      setSelectedOrder(null);
      setShowCancelDialog(false);

      toast.success("Order cancelled successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setCancellingOrderId(null);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <ShoppingBag size={17} />
          Order History
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          My Orders
        </h2>

        <p className="mt-2 text-sm text-[#927D74]">
          Keep track of your pizza orders and their delivery status.
        </p>
      </section>

      {/* Statistics */}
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

      {/* Search and Filter */}
      <section className="rounded-2xl border border-[#F0E5DA] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by pizza or restaurant..."
              className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-11 pr-4 text-sm outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            className="h-12 rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#6B5147] outline-none focus:border-[#C94B27] sm:w-48"
          >
            <option value="All Status">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Rejected">Rejected</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </section>

      {/* Order List */}
      <section className="space-y-4">
        <div>
          <h3 className="font-heading text-xl font-bold text-[#351011]">
            Your Orders
          </h3>

          <p className="mt-1 text-sm text-[#927D74]">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#F0E5DA] bg-white">
            <div className="size-10 animate-spin rounded-full border-4 border-orange-100 border-t-[#C94B27]" />
            <p className="mt-4 text-sm font-medium text-[#927D74]">
              Loading your orders...
            </p>
          </div>
        ) : fetchError ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-5 text-center">
            <XCircle size={32} className="text-red-500" />
            <p className="mt-3 text-sm text-red-600">{fetchError}</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#EADFD5] bg-white px-5 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
              <ShoppingBag size={30} />
            </div>

            <h3 className="mt-4 font-heading text-xl font-bold text-[#351011]">
              No orders found
            </h3>

            <p className="mt-2 text-sm text-[#927D74]">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <article
              key={order._id}
              className="overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-3 border-b border-[#F2E9E1] bg-[#FFFCF9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-[#A18D82]">Order ID</p>
                  <h4 className="mt-1 font-semibold text-[#351011]">
                    #{order._id}
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>

                  <p className="text-xs text-[#A18D82]">
                    Requested:{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-GB")}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
                <Image
                  src={order.menuItem.imageUrl}
                  alt={order.menuItem.name}
                  width={700}
                  height={467}
                  unoptimized
                  className="h-32 w-full rounded-xl object-cover sm:size-28"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="font-heading text-xl font-bold text-[#351011]">
                    {order.menuItem.name}
                  </h4>

                  <p className="mt-1 flex items-center gap-2 text-sm text-[#927D74]">
                    <Store size={15} className="text-[#C94B27]" />
                    {order.vendorEmail}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#927D74]">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} />
                      Delivery: {order.deliveryDate}
                    </span>
                  </div>

                  <p className="mt-3 font-bold text-[#C94B27]">
                    ৳{order.menuItem.price}
                  </p>
                </div>

                <div className="flex flex-row gap-2 sm:flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-[#EADFD5] px-4 text-xs font-semibold text-[#73584D] transition hover:bg-orange-50 sm:flex-none"
                  >
                    <Eye size={15} />
                    Details
                  </button>

                  {order.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowCancelDialog(true);
                      }}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 text-xs font-semibold text-red-600 transition hover:bg-red-50 sm:flex-none"
                    >
                      <Ban size={15} />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Order Details Dialog */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-dialog-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F0E5DA] p-5">
              <div>
                <p className="text-xs text-[#A18D82]">
                  Order #{selectedOrder._id.slice(-8).toUpperCase()}
                </p>
                <h3
                  id="order-dialog-title"
                  className="mt-1 font-heading text-xl font-bold text-[#351011]"
                >
                  Order Details
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close order details"
                onClick={() => setSelectedOrder(null)}
                className="flex size-9 items-center justify-center rounded-full bg-[#FFF7ED] text-[#73584D] transition hover:bg-orange-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-4">
                <Image
                  src={selectedOrder.menuItem.imageUrl}
                  alt={selectedOrder.menuItem.name}
                  width={80}
                  height={80}
                  unoptimized
                  className="size-20 rounded-xl object-cover"
                />

                <div>
                  <h4 className="font-semibold text-[#351011]">
                    {selectedOrder.menuItem.name}
                  </h4>

                  <p className="mt-1 text-sm text-[#927D74]">
                    {selectedOrder.vendorEmail}
                  </p>

                  <p className="mt-1 font-bold text-[#C94B27]">
                    ৳{selectedOrder.menuItem.price}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFFAF5] p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#A18D82]">
                  Order Information
                </p>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#927D74]">Status</span>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[selectedOrder.status]}`}
                    >
                      {selectedOrder.status}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#927D74]">Request Date</span>
                    <span className="font-medium text-[#51342D]">
                      {new Date(selectedOrder.createdAt).toLocaleDateString(
                        "en-GB",
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#927D74]">Delivery Date</span>
                    <span className="font-medium text-[#51342D]">
                      {new Date(
                        `${selectedOrder.deliveryDate}T00:00:00`,
                      ).toLocaleDateString("en-GB")}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-[#51342D]">
                  <MapPin size={16} className="text-[#C94B27]" />
                  Delivery Address
                </p>

                <p className="mt-2 text-sm leading-6 text-[#927D74]">
                  {selectedOrder.deliveryAddress}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#51342D]">
                  Additional Message
                </p>

                <p className="mt-2 text-sm leading-6 text-[#927D74]">
                  {selectedOrder.message || "No special instructions."}
                </p>
              </div>

              {selectedOrder.status === "Pending" && (
                <button
                  type="button"
                  onClick={() => setShowCancelDialog(true)}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-50 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <Ban size={16} />
                  Cancel This Order
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-[#A18D82]">
        Your order history is updated directly from your account.
      </p>

      {/* Cancel Confirmation Dialog */}
      {showCancelDialog && selectedOrder && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!cancellingOrderId) setShowCancelDialog(false);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Ban size={26} />
            </div>

            <h3
              id="cancel-dialog-title"
              className="mt-4 text-center font-heading text-xl font-bold text-[#351011]"
            >
              Cancel This Order?
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-[#927D74]">
              Are you sure you want to cancel your order for{" "}
              <span className="font-semibold text-[#51342D]">
                {selectedOrder.menuItem.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={!!cancellingOrderId}
                onClick={() => setShowCancelDialog(false)}
                className="h-11 flex-1 rounded-xl border border-[#EADFD5] text-sm font-semibold text-[#73584D] transition hover:bg-orange-50 disabled:opacity-50"
              >
                Keep Order
              </button>

              <button
                type="button"
                disabled={!!cancellingOrderId}
                onClick={cancelOrder}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cancellingOrderId ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Cancelling...
                  </>
                ) : (
                  "Yes, Cancel"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
