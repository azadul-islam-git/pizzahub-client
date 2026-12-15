"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Search,
  Users,
  Store,
  UserRound,
  ShieldBan,
  Mail,
  CalendarDays,
  Eye,
  X,
  UserCheck,
  Filter,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

type UserRole = "vendor" | "customer";

interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string | null;
  isBlocked: boolean;
  createdAt: string;
  businessName?: string;
  subscriptionPlan?: string;
}

type RoleFilter = "All Roles" | "vendor" | "customer";
type StatusFilter = "All Status" | "Active" | "Blocked";

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("All Roles");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All Status");

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      setLoading(true);

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to manage users.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
        {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to retrieve users.");
      }

      setUsers(result.users);
    } catch (error) {
      console.error("Manage users error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading users.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchUsers();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchUsers]);

  // Selected user
  const selectedUser = users.find((user) => user._id === selectedUserId);

  // Search and filters
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === "All Roles" || user.role === roleFilter;

      const status = user.isBlocked ? "Blocked" : "Active";

      const matchesStatus =
        statusFilter === "All Status" || status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // Block or unblock user
  const toggleUserStatus = async (user: User) => {
    const newBlockedStatus = !user.isBlocked;

    try {
      setUpdatingUserId(user._id);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in to manage users.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${user._id}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            isBlocked: newBlockedStatus,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update user status.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id
            ? { ...item, isBlocked: newBlockedStatus }
            : item,
        ),
      );

      toast.success(
        newBlockedStatus
          ? "User blocked successfully."
          : "User unblocked successfully.",
      );
    } catch (error) {
      console.error("Update user status error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while updating user status.",
      );
    } finally {
      setUpdatingUserId(null);
    }
  };

  // Statistics
  const totalVendors = users.filter((user) => user.role === "vendor").length;

  const totalCustomers = users.filter(
    (user) => user.role === "customer",
  ).length;

  const blockedUsers = users.filter((user) => user.isBlocked).length;

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      iconStyle: "bg-orange-100 text-orange-600",
    },
    {
      label: "Vendors",
      value: totalVendors,
      icon: Store,
      iconStyle: "bg-blue-100 text-blue-600",
    },
    {
      label: "Customers",
      value: totalCustomers,
      icon: UserRound,
      iconStyle: "bg-violet-100 text-violet-600",
    },
    {
      label: "Blocked Users",
      value: blockedUsers,
      icon: ShieldBan,
      iconStyle: "bg-red-100 text-red-600",
    },
  ];

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getUserImage = (user: User) => {
    return user.image || "/images/default-avatar.png";
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <Users size={17} />
          Platform Management
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-3xl font-bold text-[#351011]">
              Manage Users
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#927D74]">
              View registered vendors and customers and manage their accounts.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            disabled={loading}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#EADFD5] bg-white px-4 text-sm font-semibold text-[#73584D] transition hover:bg-orange-50 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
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
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="mt-3 font-heading text-3xl font-bold text-[#351011]">
                {loading ? (
                  <span className="inline-block h-9 w-14 animate-pulse rounded-lg bg-[#F0E5DA]" />
                ) : (
                  stat.value
                )}
              </h3>
            </div>
          );
        })}
      </section>

      {/* User Management */}
      <section className="overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm">
        <div className="border-b border-[#F2E9E1] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#351011]">
                All Users
              </h3>

              <p className="mt-1 text-sm text-[#927D74]">
                Search and manage your registered platform users.
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#C94B27]">
              {loading ? "Loading..." : `${filteredUsers.length} users found`}
            </span>
          </div>

          {/* Search and Filters */}
          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_180px_180px]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name or email..."
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-11 pr-4 text-sm outline-none transition focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />

              <select
                value={roleFilter}
                onChange={(event) =>
                  setRoleFilter(event.target.value as RoleFilter)
                }
                className="h-12 w-full appearance-none rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-10 pr-3 text-sm text-[#6B5147] outline-none focus:border-[#C94B27]"
              >
                <option value="All Roles">All Roles</option>
                <option value="vendor">Vendor</option>
                <option value="customer">Customer</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              className="h-12 rounded-xl border border-[#EADFD5] bg-[#FFFCF9] px-4 text-sm text-[#6B5147] outline-none focus:border-[#C94B27]"
            >
              <option value="All Status">All Status</option>
              <option value="Active">Active</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-187.5 text-left">
            <thead className="bg-[#FFFAF5]">
              <tr className="text-xs font-semibold uppercase tracking-wider text-[#927D74]">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F2E9E1]">
              {!loading &&
                filteredUsers.map((user) => (
                  <tr key={user._id} className="transition hover:bg-[#FFFCF9]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={getUserImage(user)}
                          alt={user.name}
                          width={44}
                          height={44}
                          unoptimized
                          className="size-11 rounded-full border border-[#F0E5DA] object-cover"
                        />

                        <div>
                          <p className="font-semibold text-[#351011]">
                            {user.name}
                          </p>

                          <p className="mt-0.5 text-xs text-[#A18D82]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          user.role === "vendor"
                            ? "bg-orange-50 text-orange-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {user.role === "vendor" ? (
                          <Store size={13} />
                        ) : (
                          <UserRound size={13} />
                        )}
                        {user.role === "vendor" ? "Vendor" : "Customer"}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#73584D]">
                      {formatDate(user.createdAt)}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge isBlocked={user.isBlocked} />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedUserId(user._id)}
                          aria-label={`View ${user.name}`}
                          className="flex size-9 items-center justify-center rounded-lg border border-[#EADFD5] text-[#73584D] transition hover:border-orange-200 hover:bg-orange-50 hover:text-[#C94B27]"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          disabled={updatingUserId === user._id}
                          onClick={() => toggleUserStatus(user)}
                          className={`flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            user.isBlocked
                              ? "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                              : "border border-red-200 text-red-600 hover:bg-red-50"
                          }`}
                        >
                          {user.isBlocked ? (
                            <>
                              <UserCheck size={14} />
                              Unblock
                            </>
                          ) : (
                            <>
                              <ShieldBan size={14} />
                              Block
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Mobile User Cards */}
        <div className="space-y-3 p-4 md:hidden">
          {!loading &&
            filteredUsers.map((user) => (
              <div
                key={user._id}
                className="rounded-xl border border-[#F0E5DA] p-4"
              >
                <div className="flex items-start gap-3">
                  <Image
                    src={getUserImage(user)}
                    alt={user.name}
                    width={48}
                    height={48}
                    unoptimized
                    className="size-12 rounded-full border border-[#F0E5DA] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-[#351011]">
                      {user.name}
                    </p>

                    <p className="mt-0.5 break-all text-xs text-[#A18D82]">
                      {user.email}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          user.role === "vendor"
                            ? "bg-orange-50 text-orange-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {user.role === "vendor" ? "Vendor" : "Customer"}
                      </span>

                      <StatusBadge isBlocked={user.isBlocked} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2 border-t border-[#F2E9E1] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedUserId(user._id)}
                    className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-[#EADFD5] text-xs font-semibold text-[#73584D] transition hover:bg-orange-50"
                  >
                    <Eye size={15} />
                    View Details
                  </button>

                  <button
                    type="button"
                    disabled={updatingUserId === user._id}
                    onClick={() => toggleUserStatus(user)}
                    className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition disabled:opacity-50 ${
                      user.isBlocked
                        ? "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        : "border border-red-200 text-red-600 hover:bg-red-50"
                    }`}
                  >
                    {user.isBlocked ? (
                      <>
                        <UserCheck size={15} />
                        Unblock
                      </>
                    ) : (
                      <>
                        <ShieldBan size={15} />
                        Block
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <RefreshCw size={28} className="animate-spin text-[#C94B27]" />
            <p className="mt-4 text-sm text-[#927D74]">
              Loading platform users...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
              <Users size={27} />
            </div>

            <h4 className="mt-4 font-heading text-lg font-bold text-[#351011]">
              No users found
            </h4>

            <p className="mt-1 text-sm text-[#927D74]">
              Try another search term or change your filters.
            </p>
          </div>
        )}
      </section>

      {/* User Details Dialog */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedUserId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-dialog-title"
            className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F0E5DA] p-5">
              <h3
                id="user-dialog-title"
                className="font-heading text-xl font-bold text-[#351011]"
              >
                User Details
              </h3>

              <button
                type="button"
                aria-label="Close user details"
                onClick={() => setSelectedUserId(null)}
                className="flex size-9 items-center justify-center rounded-full bg-[#FFF7ED] text-[#73584D] transition hover:bg-orange-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-col items-center text-center">
                <Image
                  src={getUserImage(selectedUser)}
                  alt={selectedUser.name}
                  width={96}
                  height={96}
                  unoptimized
                  className="size-24 rounded-full border-4 border-orange-100 object-cover"
                />

                <h4 className="mt-4 font-heading text-xl font-bold text-[#351011]">
                  {selectedUser.name}
                </h4>

                <p className="mt-1 break-all text-sm text-[#927D74]">
                  {selectedUser.email}
                </p>

                <StatusBadge isBlocked={selectedUser.isBlocked} />
              </div>

              <div className="mt-6 space-y-4 rounded-xl bg-[#FFFAF5] p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#927D74]">Account Role</span>
                  <span className="font-semibold capitalize text-[#351011]">
                    {selectedUser.role}
                  </span>
                </div>

                {selectedUser.businessName && (
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-[#927D74]">Business</span>
                    <span className="text-right font-semibold text-[#351011]">
                      {selectedUser.businessName}
                    </span>
                  </div>
                )}

                {selectedUser.subscriptionPlan && (
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-[#927D74]">Subscription</span>
                    <span className="font-semibold capitalize text-[#351011]">
                      {selectedUser.subscriptionPlan}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-[#927D74]">
                    <CalendarDays size={15} />
                    Joined Date
                  </span>
                  <span className="font-semibold text-[#351011]">
                    {formatDate(selectedUser.createdAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-[#927D74]">
                    <Mail size={15} />
                    Email
                  </span>
                  <span className="max-w-[60%] break-all text-right font-semibold text-[#351011]">
                    {selectedUser.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={updatingUserId === selectedUser._id}
                onClick={() => toggleUserStatus(selectedUser)}
                className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition disabled:opacity-50 ${
                  selectedUser.isBlocked
                    ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    : "bg-red-50 text-red-600 hover:bg-red-100"
                }`}
              >
                {selectedUser.isBlocked ? (
                  <>
                    <UserCheck size={17} />
                    Unblock User
                  </>
                ) : (
                  <>
                    <ShieldBan size={17} />
                    Block User
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-[#A18D82]">
        User information is retrieved from your PizzaHub database.
      </p>
    </div>
  );
}

function StatusBadge({ isBlocked }: { isBlocked: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        isBlocked ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          isBlocked ? "bg-red-500" : "bg-emerald-500"
        }`}
      />
      {isBlocked ? "Blocked" : "Active"}
    </span>
  );
}
