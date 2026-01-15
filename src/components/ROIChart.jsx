import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ROIChart({ data }) {
  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h2 className="font-semibold mb-4">Daily ROI</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="roi" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
