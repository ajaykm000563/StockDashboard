import stockData from "../utils/stocksData.js";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StockChart({ ticker }) {
  const data =
    stockData[ticker]?.map((item) => ({
      ...item,
      close: Number(item.close),
    })) || [];

  console.log("Rendering StockChart for ticker:", ticker, data);

  return (
    <div style={{ width: "100%", height: 400, backgroundColor: "#fff" }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="close" stroke="#000" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
      <h1 className="text-2xl font-bold text-gray-900 text-center">Stock Chart: {ticker}</h1>
    </div>
  );
}
