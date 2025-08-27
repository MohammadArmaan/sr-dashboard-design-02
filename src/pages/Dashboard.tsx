import { motion } from "framer-motion";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with SR Events today.
        </p>
      </motion.div>

      {/* Overview Cards */}
      <section>
        <OverviewCards />
      </section>

      {/* Analytics Section */}
      <section>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Analytics Overview
              </h2>
              <p className="text-sm text-muted-foreground">
                Real-time insights into your event management business
              </p>
            </div>
          </div>
          
          <AnalyticsCharts />
        </motion.div>
      </section>
    </div>
  );
}