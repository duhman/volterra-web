"use client";

import { motion } from "framer-motion";
import { Book, Mail, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { useDriverPortalAuth } from "@/components/driver-portal/DriverPortalAuthContext";
import { Breadcrumb } from "@/components/portal/ui";
import { useContactWidgetSafe } from "@/components/contact/ContactWidget";

const categoryColors = {
  "getting-started": "bg-accent/10 text-accent",
  billing: "bg-muted/10 text-muted",
  technical: "bg-highlight/10 text-highlight",
  general: "bg-sea/10 text-sea",
};

const categoryLabels = {
  "getting-started": "Getting Started",
  billing: "Billing",
  technical: "Technical",
  general: "General",
};

export default function DriverSupportPage() {
  const { profile } = useDriverPortalAuth();
  const contactWidget = useContactWidgetSafe();

  const handleOpenChat = () => {
    contactWidget?.openChat();
  };

  const groupedArticles = profile.supportArticles.reduce((acc, article) => {
    if (!acc[article.category]) {
      acc[article.category] = [];
    }
    acc[article.category].push(article);
    return acc;
  }, {} as Record<string, typeof profile.supportArticles>);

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
          Support & Help
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Get help and find answers to common questions
        </motion.p>
      </div>

      {/* Contact Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.a
          href="mailto:support@volterra.example.com"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="portal-card p-6 hover:shadow-lg transition-all group cursor-pointer"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Mail className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-dark">Email us</h3>
              <p className="text-sm text-dark/60">24/7 support</p>
            </div>
          </div>
          <p className="text-sm text-dark/60">
            Get help via email at support@volterra.example.com
          </p>
        </motion.a>

        <motion.a
          href="tel:+4721234567"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="portal-card p-6 hover:shadow-lg transition-all group cursor-pointer"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-xl bg-muted/10 flex items-center justify-center group-hover:bg-muted/20 transition-colors">
              <Phone className="w-6 h-6 text-muted" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-dark">Call us</h3>
              <p className="text-sm text-dark/60">Mon-Fri 9-17</p>
            </div>
          </div>
          <p className="text-sm text-dark/60">+47 21 23 45 67</p>
        </motion.a>

        <motion.button
          onClick={handleOpenChat}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="portal-card p-6 hover:shadow-lg transition-all group cursor-pointer text-left w-full"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-xl bg-sea/10 flex items-center justify-center group-hover:bg-sea/20 transition-colors">
              <MessageCircle className="w-6 h-6 text-sea" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-dark">Live chat</h3>
              <p className="text-sm text-dark/60">Quick responses</p>
            </div>
          </div>
          <p className="text-sm text-dark/60">Start a live chat conversation</p>
        </motion.button>
      </div>

      {/* Help Articles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="portal-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Book className="w-6 h-6 text-dark" />
          <h2 className="text-xl font-semibold text-dark">Help articles</h2>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedArticles).map(([category, articles], catIndex) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[category as keyof typeof categoryColors]}`}
                >
                  {categoryLabels[category as keyof typeof categoryLabels]}
                </span>
              </div>
              <div className="space-y-2">
                {articles.map((article, artIndex) => (
                  <motion.a
                    key={article.id}
                    href={article.url}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + catIndex * 0.1 + artIndex * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-snow transition-colors group"
                  >
                    <span className="text-sm text-dark group-hover:text-muted transition-colors">
                      {article.title}
                    </span>
                    <ExternalLink className="w-4 h-4 text-dark/40 group-hover:text-muted transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Common Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="portal-card p-6"
      >
        <h2 className="text-xl font-semibold text-dark mb-6">
          Common questions
        </h2>
        <div className="space-y-4">
          <details className="group">
            <summary className="flex items-center justify-between p-4 cursor-pointer bg-snow rounded-lg hover:bg-gallery transition-colors">
              <span className="text-sm font-medium text-dark">
                How do I start a charging session?
              </span>
              <span className="text-dark/40 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <div className="p-4 text-sm text-dark/70">
              Simply plug in your EV to your assigned charger. The charging will start
              automatically. You can monitor the session in real-time through the mobile app.
            </div>
          </details>

          <details className="group">
            <summary className="flex items-center justify-between p-4 cursor-pointer bg-snow rounded-lg hover:bg-gallery transition-colors">
              <span className="text-sm font-medium text-dark">
                When will I be billed?
              </span>
              <span className="text-dark/40 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <div className="p-4 text-sm text-dark/70">
              Your subscription is billed monthly on the 1st of each month. Energy consumption
              is included in your monthly invoice and charged based on actual usage.
            </div>
          </details>

          <details className="group">
            <summary className="flex items-center justify-between p-4 cursor-pointer bg-snow rounded-lg hover:bg-gallery transition-colors">
              <span className="text-sm font-medium text-dark">
                What if my charger isn't working?
              </span>
              <span className="text-dark/40 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <div className="p-4 text-sm text-dark/70">
              First, try unplugging and reconnecting your cable. If the issue persists,
              contact our support team immediately at support@volterra.example.com or call +47 21 23 45 67.
              We provide 24/7 technical support.
            </div>
          </details>

          <details className="group">
            <summary className="flex items-center justify-between p-4 cursor-pointer bg-snow rounded-lg hover:bg-gallery transition-colors">
              <span className="text-sm font-medium text-dark">
                Can I upgrade my subscription?
              </span>
              <span className="text-dark/40 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <div className="p-4 text-sm text-dark/70">
              Yes! Contact our support team to learn about available upgrade options and
              premium features. Upgrades can typically be processed within 1-2 business days.
            </div>
          </details>
        </div>
      </motion.div>
    </div>
  );
}
