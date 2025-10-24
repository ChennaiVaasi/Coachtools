import StatCard from "../StatCard";
import { Database, FileText, Target, TrendingUp } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Games"
        value={1245830}
        description="from all sources"
        icon={Database}
        trend={{ value: 12.5, isPositive: true }}
      />
      <StatCard
        title="Recent Imports"
        value={45}
        description="in last 30 days"
        icon={FileText}
      />
      <StatCard
        title="Positions Indexed"
        value={25643200}
        description="unique positions"
        icon={Target}
        trend={{ value: 8.2, isPositive: true }}
      />
      <StatCard
        title="Eval Coverage"
        value="87%"
        description="positions analyzed"
        icon={TrendingUp}
        trend={{ value: 3.1, isPositive: true }}
      />
    </div>
  );
}
