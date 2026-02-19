"use client";

import { motion } from "framer-motion";
import { Download, CheckCircle2, Clock, AlertCircle, TrendingUp } from "lucide-react";
import { useDriverPortalAuth } from "@/components/driver-portal/DriverPortalAuthContext";
import { Breadcrumb } from "@/components/portal/ui";
import { getMonthlyRecurringCost } from "@/lib/driver-portal/mock-data";

const statusIcons = {
  paid: CheckCircle2,
  pending: Clock,
  overdue: AlertCircle,
};

const statusColors = {
  paid: "text-green-600 bg-green-50",
  pending: "text-amber-600 bg-amber-50",
  overdue: "text-red-600 bg-red-50",
};

const statusLabels = {
  paid: "Paid",
  pending: "Pending",
  overdue: "Overdue",
};

export default function DriverBillingPage() {
  const { profile } = useDriverPortalAuth();
  const monthlyRecurring = getMonthlyRecurringCost(profile.products);

  // Calculate total paid this year
  const currentYear = new Date().getFullYear();
  const yearTotal = profile.billing
    .filter((b) => b.date.getFullYear() === currentYear && b.status === "paid")
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Header */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl lg:text-3xl font-bold text-dark"
        >
          Billing & Invoices
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          View your payment history and manage billing
        </motion.p>
      </div>

      {/* Billing Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="portal-card p-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-dark/60">Monthly recurring</p>
              <p className="text-2xl font-bold text-dark">
                {monthlyRecurring} kr
              </p>
            </div>
          </div>
          <p className="text-xs text-dark/60">Next billing: Feb 1, 2026</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="portal-card p-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-muted/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-muted" />
            </div>
            <div>
              <p className="text-sm text-dark/60">Total {currentYear}</p>
              <p className="text-2xl font-bold text-dark">
                {yearTotal.toLocaleString("en-US")} kr
              </p>
            </div>
          </div>
          <p className="text-xs text-dark/60">All payments up to date</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="portal-card p-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-sea/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-sea" />
            </div>
            <div>
              <p className="text-sm text-dark/60">Average monthly</p>
              <p className="text-2xl font-bold text-dark">
                {Math.round(yearTotal / new Date().getMonth() || 1)} kr
              </p>
            </div>
          </div>
          <p className="text-xs text-dark/60">Including energy costs</p>
        </motion.div>
      </div>

      {/* Invoice History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="portal-card p-6"
      >
        <h2 className="text-xl font-semibold text-dark mb-6">
          Invoice history
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-snow">
                <th className="text-left py-3 px-4 text-sm font-semibold text-dark">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-dark">
                  Description
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-dark">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-dark">
                  Status
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-dark">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {profile.billing.map((invoice, index) => {
                const StatusIcon = statusIcons[invoice.status];
                return (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="border-b border-snow last:border-0 hover:bg-snow/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <p className="text-sm text-dark">
                        {invoice.date.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-dark">{invoice.description}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm font-semibold text-dark">
                        {invoice.amount.toLocaleString("en-US")} kr
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${statusColors[invoice.status]}`}
                      >
                        <StatusIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          {statusLabels[invoice.status]}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {invoice.invoiceUrl && (
                        <button className="inline-flex items-center gap-2 text-sm text-muted hover:text-sea transition-colors">
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Payment Method */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="portal-card p-6"
      >
        <h2 className="text-xl font-semibold text-dark mb-6">
          Payment method
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-gradient-to-r from-gray-700 to-gray-900 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VISA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-dark">•••• •••• •••• 4242</p>
              <p className="text-xs text-dark/60">Expires 12/26</p>
            </div>
          </div>
          <button className="px-4 py-2 text-sm font-medium text-muted hover:text-sea transition-colors">
            Update
          </button>
        </div>
      </motion.div>
    </div>
  );
}
