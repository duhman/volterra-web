"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Package, Calendar, DollarSign } from "lucide-react";
import { useDriverPortalAuth } from "@/components/driver-portal/DriverPortalAuthContext";
import { Breadcrumb } from "@/components/portal/ui";

export default function DriverSubscriptionPage() {
  const { profile } = useDriverPortalAuth();
  
  const activeProducts = profile.products.filter((p) => p.status === "active");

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
          Subscription & Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Manage your charging services and subscriptions
        </motion.p>
      </div>

      {/* Active Products */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="portal-card p-6"
      >
        <h2 className="text-xl font-semibold text-dark mb-6">
          Active products
        </h2>
        <div className="space-y-4">
          {activeProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="border border-snow rounded-xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Package className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark">
                      {product.name}
                    </h3>
                    <p className="text-sm text-dark/60 mt-1">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Active
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-snow">
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-muted" />
                  <div>
                    <p className="text-xs text-dark/60">Price</p>
                    <p className="text-sm font-semibold text-dark">
                      {product.price.toLocaleString("en-US")} kr
                      {product.billingCycle && product.billingCycle !== "one-time"
                        ? ` / ${product.billingCycle === "monthly" ? "mo" : "yr"}`
                        : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-muted" />
                  <div>
                    <p className="text-xs text-dark/60">Active since</p>
                    <p className="text-sm font-semibold text-dark">
                      {product.since?.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-muted" />
                  <div>
                    <p className="text-xs text-dark/60">Type</p>
                    <p className="text-sm font-semibold text-dark capitalize">
                      {product.type}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Subscription Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="portal-card p-6"
      >
        <h2 className="text-xl font-semibold text-dark mb-6">
          Subscription details
        </h2>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-dark/60 mb-2">Housing association</p>
              <p className="text-base font-semibold text-dark">
                {profile.housingAssociation}
              </p>
            </div>
            <div>
              <p className="text-sm text-dark/60 mb-2">Unit number</p>
              <p className="text-base font-semibold text-dark">
                {profile.unit}
              </p>
            </div>
            <div>
              <p className="text-sm text-dark/60 mb-2">Member since</p>
              <p className="text-base font-semibold text-dark">
                {profile.since.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-sm text-dark/60 mb-2">Contact email</p>
              <p className="text-base font-semibold text-dark">
                {profile.email}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Upgrade Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="portal-card p-6 bg-gradient-to-r from-celery/5 to-sea/5 border-accent/20"
      >
        <h3 className="text-lg font-semibold text-dark mb-2">
          Looking to upgrade?
        </h3>
        <p className="text-sm text-dark/60 mb-4">
          Contact our support team to learn about premium features and add-ons available
          for your subscription.
        </p>
        <button className="px-4 py-2 bg-dark text-white rounded-lg hover:bg-dark/90 transition-colors text-sm font-medium">
          Contact support
        </button>
      </motion.div>
    </div>
  );
}
