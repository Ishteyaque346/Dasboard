import { useEffect, useState } from "react";
import StatCard from "./components/StatCard";
import ROIChart from "./components/ROIChart";
import LevelIncomeTable from "./components/LevelIncomeTable";
import ReferralTree from "./components/ReferralTree";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data.json");
        const jsonData = await response.json();
        setData(jsonData);
        setLoading(false);
      } catch {
        setError("Failed to load dashboard data");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="p-6 animate-pulse ">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">{error}</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Investment Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Investments"
          value={`₹${data.totalInvestments}`}
        />
      </div>

      <ROIChart data={data.dailyROI} />

      <LevelIncomeTable data={data.levelIncome} />

      <ReferralTree data={data.referrals} />
    </div>
  );
}
