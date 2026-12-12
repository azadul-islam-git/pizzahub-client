"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  Ban,
  MapPin,
  CalendarDays,
  Store,
  Eye,
  Pizza,
  PackageCheck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

type OrderStatus = "Pending" | "Accepted" | "Rejected" | "Cancelled";

interface Order {
  id: number;
  itemName: string;
  itemImage: string;
  vendorName: string;
  vendorEmail: string;
  quantity: number;
  price: number;
  deliveryDate: string;
  deliveryAddress: string;
  requestDate: string;
  status: OrderStatus;
  message: string;
}

const initialOrders: Order[] = [
  {
    id: 2001,
    itemName: "Classic Margherita",
    itemImage:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
    vendorName: "Italian Pizza House",
    vendorEmail: "italianpizza@example.com",
    quantity: 2,
    price: 450,
    deliveryDate: "2026-12-15",
    deliveryAddress: "House 12, Road 5, Dhanmondi, Dhaka",
    requestDate: "2026-12-12",
    status: "Pending",
    message: "Please make it extra cheesy.",
  },
  {
    id: 2002,
    itemName: "Pepperoni Feast",
    itemImage:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700",
    vendorName: "Pizza Corner",
    vendorEmail: "pizzacorner@example.com",
    quantity: 1,
    price: 650,
    deliveryDate: "2026-12-16",
    deliveryAddress: "Banani, Road 11, Dhaka",
    requestDate: "2026-12-11",
    status: "Accepted",
    message: "Please call before delivery.",
  },
  {
    id: 2003,
    itemName: "BBQ Chicken Pizza",
    itemImage:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700",
    vendorName: "Oven Fresh",
    vendorEmail: "ovenfresh@example.com",
    quantity: 1,
    price: 720,
    deliveryDate: "2026-12-17",
    deliveryAddress: "Mirpur 10, Dhaka",
    requestDate: "2026-12-10",
    status: "Rejected",
    message: "No onions, please.",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  Accepted: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-red-50 text-red-700",
  Cancelled: "border-gray-200 bg-gray-100 text-gray-600",
};

export default function CustomerMyOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        order.itemName.toLowerCase().includes(searchValue) ||
        order.vendorName.toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "All Status" || order.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  const cancelOrder = (orderId: number) => {
    const order = orders.find((item) => item.id === orderId);

    if (!order || order.status !== "Pending") {
      toast.error("Only pending orders can be cancelled.");
      return;
    }

    setOrders((previous) =>
      previous.map((item) =>
        item.id === orderId ? { ...item, status: "Cancelled" } : item,
      ),
    );

    setSelectedOrder(null);
    toast.success("Order cancelled successfully.");
  };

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

        {filteredOrders.length === 0 ? (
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
              key={order.id}
              className="overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-3 border-b border-[#F2E9E1] bg-[#FFFCF9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-[#A18D82]">Order ID</p>
                  <h4 className="mt-1 font-semibold text-[#351011]">
                    #{order.id}
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>

                  <p className="text-xs text-[#A18D82]">
                    Requested: {order.requestDate}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
                <Image
                  src={order.itemImage}
                  alt={order.itemName}
                  width={700}
                  height={467}
                  className="h-32 w-full rounded-xl object-cover sm:size-28"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="font-heading text-xl font-bold text-[#351011]">
                    {order.itemName}
                  </h4>

                  <p className="mt-1 flex items-center gap-2 text-sm text-[#927D74]">
                    <Store size={15} className="text-[#C94B27]" />
                    {order.vendorName}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#927D74]">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} />
                      Delivery: {order.deliveryDate}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <PackageCheck size={14} />
                      Quantity: {order.quantity}
                    </span>
                  </div>

                  <p className="mt-3 font-bold text-[#C94B27]">
                    ৳{order.price * order.quantity}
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
                      onClick={() => cancelOrder(order.id)}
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
                  Order #{selectedOrder.id}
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
                  src={selectedOrder.itemImage}
                  alt={selectedOrder.itemName}
                  width={80}
                  height={80}
                  className="size-20 rounded-xl object-cover"
                />

                <div>
                  <h4 className="font-semibold text-[#351011]">
                    {selectedOrder.itemName}
                  </h4>

                  <p className="mt-1 text-sm text-[#927D74]">
                    {selectedOrder.vendorName}
                  </p>

                  <p className="mt-1 font-bold text-[#C94B27]">
                    ৳{selectedOrder.price * selectedOrder.quantity}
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
                    <span className="text-[#927D74]">Quantity</span>
                    <span className="font-medium text-[#51342D]">
                      {selectedOrder.quantity}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#927D74]">Request Date</span>
                    <span className="font-medium text-[#51342D]">
                      {selectedOrder.requestDate}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#927D74]">Delivery Date</span>
                    <span className="font-medium text-[#51342D]">
                      {selectedOrder.deliveryDate}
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
                  onClick={() => cancelOrder(selectedOrder.id)}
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
        Preview data only. Order changes are not saved to the database.
      </p>
    </div>
  );
}
