"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  Store,
  UserRound,
  ShieldCheck,
  ShieldBan,
  Mail,
  CalendarDays,
  Eye,
  X,
  UserCheck,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

type UserRole = "Vendor" | "Customer";
type UserStatus = "Active" | "Blocked";

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  image: string;
  joinedAt: string;
  status: UserStatus;
  businessName?: string;
}

const initialUsers: User[] = [
  {
    id: 1,
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Vendor",
    image: "https://i.pravatar.cc/150?img=12",
    joinedAt: "2026-11-20",
    status: "Active",
    businessName: "Italian Pizza House",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Customer",
    image: "https://i.pravatar.cc/150?img=47",
    joinedAt: "2026-11-22",
    status: "Active",
  },
  {
    id: 3,
    name: "Tanvir Hasan",
    email: "tanvir@example.com",
    role: "Vendor",
    image: "https://i.pravatar.cc/150?img=13",
    joinedAt: "2026-11-25",
    status: "Blocked",
    businessName: "Pizza Corner",
  },
  {
    id: 4,
    name: "Maliha Rahman",
    email: "maliha@example.com",
    role: "Customer",
    image: "https://i.pravatar.cc/150?img=44",
    joinedAt: "2026-12-01",
    status: "Active",
  },
  {
    id: 5,
    name: "Sabbir Hossain",
    email: "sabbir@example.com",
    role: "Vendor",
    image: "https://i.pravatar.cc/150?img=14",
    joinedAt: "2026-12-03",
    status: "Active",
    businessName: "Oven Fresh",
  },
  {
    id: 6,
    name: "Ayesha Akter",
    email: "ayesha@example.com",
    role: "Customer",
    image: "https://i.pravatar.cc/150?img=45",
    joinedAt: "2026-12-05",
    status: "Active",
  },
];

export default function ManageUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === "All Roles" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All Status" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const toggleUserStatus = (userId: number) => {
    const user = users.find((item) => item.id === userId);

    if (!user) return;

    const newStatus: UserStatus =
      user.status === "Active" ? "Blocked" : "Active";

    setUsers((previous) =>
      previous.map((item) =>
        item.id === userId ? { ...item, status: newStatus } : item,
      ),
    );

    if (selectedUser?.id === userId) {
      setSelectedUser({ ...user, status: newStatus });
    }

    toast.success(
      newStatus === "Blocked"
        ? "User blocked successfully."
        : "User unblocked successfully.",
    );
  };

  const totalVendors = users.filter((user) => user.role === "Vendor").length;
  const totalCustomers = users.filter(
    (user) => user.role === "Customer",
  ).length;
  const blockedUsers = users.filter((user) => user.status === "Blocked").length;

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

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <Users size={17} />
          Platform Management
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          Manage Users
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#927D74]">
          View registered vendors and customers and manage their accounts.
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
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${stat.iconStyle}`}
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
              {filteredUsers.length} users found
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
                onChange={(event) => setRoleFilter(event.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-[#EADFD5] bg-[#FFFCF9] pl-10 pr-3 text-sm text-[#6B5147] outline-none focus:border-[#C94B27]"
              >
                <option value="All Roles">All Roles</option>
                <option value="Vendor">Vendor</option>
                <option value="Customer">Customer</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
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
              {filteredUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-[#FFFCF9]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={user.image}
                        alt={user.name}
                        width={44}
                        height={44}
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
                        user.role === "Vendor"
                          ? "bg-orange-50 text-orange-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {user.role === "Vendor" ? (
                        <Store size={13} />
                      ) : (
                        <UserRound size={13} />
                      )}
                      {user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#73584D]">
                    {user.joinedAt}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          user.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-red-500"
                        }`}
                      />
                      {user.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(user)}
                        aria-label={`View ${user.name}`}
                        className="flex size-9 items-center justify-center rounded-lg border border-[#EADFD5] text-[#73584D] transition hover:border-orange-200 hover:bg-orange-50 hover:text-[#C94B27]"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleUserStatus(user.id)}
                        className={`flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition ${
                          user.status === "Active"
                            ? "border border-red-200 text-red-600 hover:bg-red-50"
                            : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        {user.status === "Active" ? (
                          <>
                            <ShieldBan size={14} />
                            Block
                          </>
                        ) : (
                          <>
                            <UserCheck size={14} />
                            Unblock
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
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="rounded-xl border border-[#F0E5DA] p-4"
            >
              <div className="flex items-start gap-3">
                <Image
                  src={user.image}
                  alt={user.name}
                  width={48}
                  height={48}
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
                        user.role === "Vendor"
                          ? "bg-orange-50 text-orange-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {user.role}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        user.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-2 border-t border-[#F2E9E1] pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedUser(user)}
                  className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-[#EADFD5] text-xs font-semibold text-[#73584D] transition hover:bg-orange-50"
                >
                  <Eye size={15} />
                  View Details
                </button>

                <button
                  type="button"
                  onClick={() => toggleUserStatus(user.id)}
                  className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition ${
                    user.status === "Active"
                      ? "border border-red-200 text-red-600 hover:bg-red-50"
                      : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  }`}
                >
                  {user.status === "Active" ? (
                    <>
                      <ShieldBan size={15} />
                      Block
                    </>
                  ) : (
                    <>
                      <UserCheck size={15} />
                      Unblock
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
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
          onClick={() => setSelectedUser(null)}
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
                onClick={() => setSelectedUser(null)}
                className="flex size-9 items-center justify-center rounded-full bg-[#FFF7ED] text-[#73584D] transition hover:bg-orange-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-col items-center text-center">
                <Image
                  src={selectedUser.image}
                  alt={selectedUser.name}
                  width={96}
                  height={96}
                  className="size-24 rounded-full border-4 border-orange-100 object-cover"
                />

                <h4 className="mt-4 font-heading text-xl font-bold text-[#351011]">
                  {selectedUser.name}
                </h4>

                <p className="mt-1 break-all text-sm text-[#927D74]">
                  {selectedUser.email}
                </p>

                <span
                  className={`mt-3 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    selectedUser.status === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {selectedUser.status}
                </span>
              </div>

              <div className="mt-6 space-y-4 rounded-xl bg-[#FFFAF5] p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#927D74]">Account Role</span>
                  <span className="font-semibold text-[#351011]">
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

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#927D74]">Joined Date</span>
                  <span className="font-semibold text-[#351011]">
                    {selectedUser.joinedAt}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleUserStatus(selectedUser.id)}
                className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${
                  selectedUser.status === "Active"
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                {selectedUser.status === "Active" ? (
                  <>
                    <ShieldBan size={17} />
                    Block User
                  </>
                ) : (
                  <>
                    <UserCheck size={17} />
                    Unblock User
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-[#A18D82]">
        Preview data only. User changes are not saved to the database.
      </p>
    </div>
  );
}
