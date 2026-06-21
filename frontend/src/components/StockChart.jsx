import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const StockChart = ({ points = [] }) => {
  const labels = points.map((point) =>
    new Date(point.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: points.map((point) => point.price),
        borderColor: "#1f7a5c",
        backgroundColor: "rgba(31, 122, 92, 0.12)",
        tension: 0.35,
        fill: true,
        pointRadius: 3
      }
    ]
  };

  return (
    <Line
      data={data}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            ticks: {
              callback: (value) => `$${value}`
            }
          }
        }
      }}
    />
  );
};

export default StockChart;
