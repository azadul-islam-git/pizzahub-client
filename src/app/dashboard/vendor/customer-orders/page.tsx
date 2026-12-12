"use client";

import { useMemo, useState } from "react";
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
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

type OrderStatus = "Pending" | "Accepted" | "Rejected";

interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  itemName: string;
  itemImage: string;
  quantity: number;
  price: number;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  requestDate: string;
  status: OrderStatus;
}

const initialOrders: Order[] = [
  {
    id: 1001,
    customerName: "Rahim Ahmed",
    customerEmail: "rahim@example.com",
    itemName: "Classic Margherita",
    itemImage:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
    quantity: 2,
    price: 450,
    deliveryDate: "2026-12-15",
    deliveryAddress: "House 12, Road 5, Dhanmondi, Dhaka",
    message: "Please make it extra cheesy.",
    requestDate: "2026-12-12",
    status: "Pending",
  },
  {
    id: 1002,
    customerName: "Nusrat Jahan",
    customerEmail: "nusrat@example.com",
    itemName: "Pepperoni Feast",
    itemImage:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700",
    quantity: 1,
    price: 650,
    deliveryDate: "2026-12-16",
    deliveryAddress: "Banani, Road 11, Dhaka",
    message: "Please call before delivery.",
    requestDate: "2026-12-11",
    status: "Accepted",
  },
  {
    id: 1003,
    customerName: "Sabbir Hossain",
    customerEmail: "sabbir@example.com",
    itemName: "BBQ Chicken Pizza",
    itemImage:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700",
    quantity: 1,
    price: 720,
    deliveryDate: "2026-12-17",
    deliveryAddress: "Mirpur 10, Dhaka",
    message: "No onions, please.",
    requestDate: "2026-12-10",
    status: "Rejected",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  Accepted: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-red-50 text-red-700",
};

export default function VendorCustomerOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        order.customerName.toLowerCase().includes(searchValue) ||
        order.itemName.toLowerCase().includes(searchValue) ||
        order.customerEmail.toLowerCase().includes(searchValue);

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
      value: orders.filter((order) => order.status === "Pending").length,
      icon: Clock3,
      color: "bg-amber-100 text-amber-600",
    },
    {
      label: "Accepted",
      value: orders.filter((order) => order.status === "Accepted").length,
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Rejected",
      value: orders.filter((order) => order.status === "Rejected").length,
      icon: XCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  const updateOrderStatus = (
    orderId: number,
    newStatus: "Accepted" | "Rejected",
  ) => {
    const selectedOrder = orders.find((order) => order.id === orderId);

    if (!selectedOrder || selectedOrder.status !== "Pending") {
      toast.error("This order can no longer be updated.");
      return;
    }

    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );

    toast.success(`Order ${newStatus.toLowerCase()} successfully.`);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <ShoppingBag size={17} />
          Order Management
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          Customer Orders
        </h2>

        <p className="mt-2 text-sm text-[#927D74]">
          Review incoming orders and manage your customers&apos; requests.
        </p>
      </section>

      {/* Summary */}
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
              placeholder="Search by customer or item name..."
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
          </select>
        </div>
      </section>

      {/* Orders */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading text-xl font-bold text-[#351011]">
              Incoming Orders
            </h3>

            <p className="mt-1 text-sm text-[#927D74]">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#EADFD5] bg-white px-5 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
              <PackageCheck size={30} />
            </div>

            <h3 className="mt-4 font-heading text-xl font-bold text-[#351011]">
              No orders found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#927D74]">
              There are no orders matching your search or selected status.
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <article
              key={order.id}
              className="overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm transition hover:shadow-md"
            >
              {/* Order Header */}
              <div className="flex flex-col gap-3 border-b border-[#F2E9E1] bg-[#FFFCF9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                  <p className="text-xs font-medium text-[#A18D82]">Order ID</p>

                  <h3 className="mt-1 font-semibold text-[#351011]">
                    #{order.id}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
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

              <div className="grid gap-6 p-5 lg:grid-cols-[1fr_1fr] lg:p-6">
                {/* Customer and Item */}
                <div className="space-y-5">
                  <div>
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A18D82]">
                      <UserRound size={15} />
                      Customer Information
                    </p>

                    <h4 className="font-semibold text-[#351011]">
                      {order.customerName}
                    </h4>

                    <p className="mt-1 text-sm text-[#927D74]">
                      {order.customerEmail}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 rounded-xl bg-[#FFFAF5] p-3">
                    <Image
                      src={order.itemImage}
                      alt={order.itemName}
                      width={80}
                      height={80}
                      unoptimized
                      className="size-20 shrink-0 rounded-xl object-cover"
                    />

                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#A18D82]">
                        <Pizza size={14} />
                        Ordered Item
                      </p>

                      <h4 className="mt-1 font-semibold text-[#351011]">
                        {order.itemName}
                      </h4>

                      <p className="mt-1 text-sm text-[#927D74]">
                        Quantity: {order.quantity}
                      </p>

                      <p className="mt-1 font-bold text-[#C94B27]">
                        ৳{order.price * order.quantity}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Delivery Information */}
                <div className="space-y-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A18D82]">
                    <PackageCheck size={15} />
                    Delivery Information
                  </p>

                  <div className="flex gap-3">
                    <CalendarDays
                      size={18}
                      className="mt-0.5 shrink-0 text-[#C94B27]"
                    />

                    <div>
                      <p className="text-xs text-[#A18D82]">Delivery Date</p>
                      <p className="mt-1 text-sm font-semibold text-[#51342D]">
                        {order.deliveryDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-[#C94B27]"
                    />

                    <div>
                      <p className="text-xs text-[#A18D82]">Delivery Address</p>
                      <p className="mt-1 text-sm leading-6 text-[#51342D]">
                        {order.deliveryAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MessageSquareText
                      size={18}
                      className="mt-0.5 shrink-0 text-[#C94B27]"
                    />

                    <div>
                      <p className="text-xs text-[#A18D82]">Customer Message</p>
                      <p className="mt-1 text-sm leading-6 text-[#51342D]">
                        {order.message || "No special instructions."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {order.status === "Pending" ? (
                <div className="flex flex-col gap-3 border-t border-[#F2E9E1] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                  <button
                    type="button"
                    onClick={() => updateOrderStatus(order.id, "Rejected")}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-200 px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <XCircle size={17} />
                    Reject Order
                  </button>

                  <button
                    type="button"
                    onClick={() => updateOrderStatus(order.id, "Accepted")}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#A92F26] px-5 text-sm font-semibold text-white transition hover:bg-[#87221D]"
                  >
                    <CheckCircle2 size={17} />
                    Accept Order
                  </button>
                </div>
              ) : (
                <div className="border-t border-[#F2E9E1] px-5 py-4 sm:px-6">
                  <p className="text-center text-xs font-medium text-[#A18D82] sm:text-right">
                    This order has already been {order.status.toLowerCase()}.
                  </p>
                </div>
              )}
            </article>
          ))
        )}
      </section>

      <p className="text-center text-xs text-[#A18D82]">
        Preview data only. Order changes are not saved to the database.
      </p>
    </div>
  );
}
