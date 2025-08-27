import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: React.ElementType;
  index: number;
}

function MetricCard({ title, value, change, trend, icon: Icon, index }: MetricCardProps) {
  const trendColor = trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground";
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="relative overflow-hidden bg-gradient-card border-0 shadow-md hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary">
            <Icon className="h-5 w-5 text-primary-foreground" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-card-foreground">{value}</div>
          <div className={`flex items-center gap-1 text-xs ${trendColor} mt-1`}>
            {TrendIcon && <TrendIcon className="h-3 w-3" />}
            <span>{change}</span>
          </div>
        </CardContent>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-primary opacity-20"></div>
      </Card>
    </motion.div>
  );
}

export function OverviewCards() {
  const metrics = [
    {
      title: "Total Events",
      value: "2,847",
      change: "+12.5% from last month",
      trend: "up" as const,
      icon: Calendar
    },
    {
      title: "Total Revenue",
      value: "$847,692",
      change: "+8.2% from last month",
      trend: "up" as const,
      icon: DollarSign
    },
    {
      title: "Active Vendors",
      value: "143",
      change: "+5 new this month",
      trend: "up" as const,
      icon: Users
    },
    {
      title: "Pending Approvals",
      value: "23",
      change: "-3 from yesterday",
      trend: "down" as const,
      icon: AlertCircle
    }
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <MetricCard key={metric.title} {...metric} index={index} />
      ))}
    </div>
  );
}