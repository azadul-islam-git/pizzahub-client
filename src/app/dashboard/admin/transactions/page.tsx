"use client";

import { useEffect, useMemo, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
  Search,
  Receipt,
  Store,
  CreditCard,
  CircleCheck,
  CircleX,
  Clock3,
  Eye,
  X,
  ShieldCheck,
  Filter,
} from "lucide-react";

type PaymentStatus = "Completed" | "Pending" | "Failed";
type Plan = "Premium" | "Free";

interface Transaction {
  id: string;
  vendor: string;
  email: string;
  plan: Plan;
  amount: number;
  currency: string;
  status: PaymentStatus;
  date: string;
  stripeSessionId: string;
}

const statusStyles: Record<PaymentStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-600",
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication failed. Please sign in again.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/admin/transactions`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to retrieve transactions.");
        }

        const formattedTransactions: Transaction[] = data.transactions.map(
          (transaction: {
            _id: string;
            vendorName: string;
            vendorEmail: string;
            plan: string;
            amount: number;
            currency: string;
            status: string;
            createdAt: string;
            stripeSessionId: string;
          }) => ({
            id: transaction._id,
            vendor: transaction.vendorName || "Unknown Vendor",
            email: transaction.vendorEmail || "No email",
            plan: transaction.plan === "premium" ? "Premium" : "Free",
            amount: Number(transaction.amount),
            currency: transaction.currency.toUpperCase(),
            status:
              transaction.status === "paid"
                ? "Completed"
                : transaction.status === "pending"
                  ? "Pending"
                  : "Failed",
            date: new Date(transaction.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            }),
            stripeSessionId: transaction.stripeSessionId,
          }),
        );

        setTransactions(formattedTransactions);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load transactions.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        transaction.vendor.toLowerCase().includes(searchValue) ||
        transaction.email.toLowerCase().includes(searchValue) ||
        transaction.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All Status" || transaction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, statusFilter]);

  const completedTransactions = transactions.filter(
    (transaction) => transaction.status === "Completed",
  );

  const pendingTransactions = transactions.filter(
    (transaction) => transaction.status === "Pending",
  );

  const failedTransactions = transactions.filter(
    (transaction) => transaction.status === "Failed",
  );

  const totalRevenue = completedTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const stats = [
    {
      label: "Total Transactions",
      value: transactions.length,
      icon: Receipt,
      style: "bg-orange-100 text-orange-600",
    },
    {
      label: "Successful Payments",
      value: completedTransactions.length,
      icon: CircleCheck,
      style: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Pending Payments",
      value: pendingTransactions.length,
      icon: Clock3,
      style: "bg-amber-100 text-amber-600",
    },
    {
      label: "Failed Payments",
      value: failedTransactions.length,
      icon: CircleX,
      style: "bg-red-100 text-red-600",
    },
  ];

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <Receipt size={17} />
          Platform Finance
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          Transactions
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#927D74]">
          Monitor vendor subscriptions and payment activity across PizzaHub.
        </p>
      </section>

      {/* Revenue Highlight */}
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#471014] via-[#711D1D] to-[#A92F26] p-6 text-white shadow-lg shadow-red-950/10 sm:p-8">
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-sm font-medium text-orange-100">
            <CreditCard size={17} />
            Confirmed Subscription Revenue
          </div>

          <h3 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
            {formatAmount(totalRevenue, "USD")}
          </h3>

          <p className="mt-2 text-sm text-white/65">
            Calculated from completed payments only.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-8 -top-12 flex size-56 items-center justify-center rounded-full border border-white/10 bg-white/5">
          <div className="flex size-36 items-center justify-center rounded-full border border-white/10">
            <CreditCard size={65} className="text-white/20" />
          </div>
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

      {/* Transactions Table */}
      <section className="overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white shadow-sm">
        <div className="border-b border-[#F2E9E1] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#351011]">
                Payment History
              </h3>

              <p className="mt-1 text-sm text-[#927D74]">
                Review vendor subscription payment records.
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#C94B27]">
              {filteredTransactions.length} records found
            </span>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_200px]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D82]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search vendor, email, or transaction ID..."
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
                <option>Completed</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-212.5 text-left">
            <thead className="bg-[#FFFAF5]">
              <tr className="text-xs font-semibold uppercase tracking-wider text-[#927D74]">
                <th className="px-6 py-4">Vendor</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Payment Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F2E9E1]">
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition hover:bg-[#FFFCF9]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#F0E5DA] bg-orange-50 text-[#C94B27]">
                        <Store size={20} />
                      </div>

                      <div>
                        <p className="font-semibold text-[#351011]">
                          {transaction.vendor}
                        </p>
                        <p className="mt-0.5 text-xs text-[#A18D82]">
                          {transaction.email}
                        </p>
                        <p className="mt-1 text-[11px] text-[#B09D91]">
                          {transaction.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                      <CreditCard size={13} />
                      {transaction.plan}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm font-bold text-[#351011]">
                    {formatAmount(transaction.amount, transaction.currency)}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[transaction.status]}`}
                    >
                      {transaction.status === "Completed" && (
                        <CircleCheck size={13} />
                      )}
                      {transaction.status === "Pending" && <Clock3 size={13} />}
                      {transaction.status === "Failed" && <CircleX size={13} />}
                      {transaction.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#73584D]">
                    {transaction.date}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedTransaction(transaction)}
                      aria-label={`View ${transaction.id}`}
                      className="inline-flex size-9 items-center justify-center rounded-lg border border-[#EADFD5] text-[#73584D] transition hover:border-orange-200 hover:bg-orange-50 hover:text-[#C94B27]"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 p-4 md:hidden">
          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="rounded-xl border border-[#F0E5DA] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#C94B27]">
                  <Store size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="truncate font-semibold text-[#351011]">
                    {transaction.vendor}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#A18D82]">
                    {transaction.id}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[transaction.status]}`}
                >
                  {transaction.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#F2E9E1] pt-3 text-sm">
                <div>
                  <p className="text-xs text-[#A18D82]">Subscription</p>
                  <p className="mt-1 font-semibold text-[#351011]">
                    {transaction.plan}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#A18D82]">Amount</p>
                  <p className="mt-1 font-semibold text-[#351011]">
                    {formatAmount(transaction.amount, transaction.currency)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#A18D82]">Date</p>
                  <p className="mt-1 font-semibold text-[#351011]">
                    {transaction.date}
                  </p>
                </div>

                <div className="flex items-end justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedTransaction(transaction)}
                    className="flex h-9 items-center justify-center gap-2 rounded-lg border border-[#EADFD5] px-3 text-xs font-semibold text-[#73584D] transition hover:bg-orange-50"
                  >
                    <Eye size={14} />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {isLoading ? (
          <div className="py-16 text-center text-sm text-[#927D74]">
            Loading transactions...
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
              <Receipt size={27} />
            </div>

            <h4 className="mt-4 font-heading text-lg font-bold text-[#351011]">
              No transactions found
            </h4>

            <p className="mt-1 text-sm text-[#927D74]">
              Try another search term or change your status filter.
            </p>
          </div>
        ) : null}
      </section>

      {/* Read-only Notice */}
      <section className="flex gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h4 className="font-heading font-bold text-blue-950">
            Protected Payment Records
          </h4>

          <p className="mt-1 text-sm leading-6 text-blue-800/70">
            Transaction records are read-only. Payment statuses are updated only
            through verified payment provider events. Administrators cannot
            manually change payment results.
          </p>
        </div>
      </section>

      {/* Transaction Details Dialog */}
      {selectedTransaction && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTransaction(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="transaction-dialog-title"
            className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F0E5DA] p-5">
              <div>
                <h3
                  id="transaction-dialog-title"
                  className="font-heading text-xl font-bold text-[#351011]"
                >
                  Transaction Details
                </h3>
                <p className="mt-1 text-xs text-[#A18D82]">
                  {selectedTransaction.id}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close transaction details"
                onClick={() => setSelectedTransaction(null)}
                className="flex size-9 items-center justify-center rounded-full bg-[#FFF7ED] text-[#73584D] transition hover:bg-orange-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-orange-50 text-[#C94B27]">
                  <Receipt size={30} />
                </div>

                <h4 className="mt-4 font-heading text-3xl font-bold text-[#351011]">
                  {formatAmount(
                    selectedTransaction.amount,
                    selectedTransaction.currency,
                  )}
                </h4>

                <span
                  className={`mt-3 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedTransaction.status]}`}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <div className="mt-6 space-y-4 rounded-xl bg-[#FFFAF5] p-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[#927D74]">
                    <Store size={15} />
                    Vendor
                  </span>
                  <span className="text-right font-semibold text-[#351011]">
                    {selectedTransaction.vendor}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#927D74]">Email</span>
                  <span className="break-all text-right font-semibold text-[#351011]">
                    {selectedTransaction.email}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#927D74]">Subscription Plan</span>
                  <span className="font-semibold text-[#351011]">
                    {selectedTransaction.plan}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#927D74]">Transaction Date</span>
                  <span className="font-semibold text-[#351011]">
                    {selectedTransaction.date}
                  </span>
                </div>

                <div className="border-t border-[#EADFD5] pt-3">
                  <p className="text-xs text-[#927D74]">Stripe Session ID</p>
                  <p className="mt-1 break-all text-xs font-medium text-[#73584D]">
                    {selectedTransaction.stripeSessionId}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-[#A18D82]">
                This payment record is read-only.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
