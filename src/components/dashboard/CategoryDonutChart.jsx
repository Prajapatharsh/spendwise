import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { formatCurrency } from "../../utils/format";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryDonutChart({ data }) {
  if (!data.length) {
    return <div className="empty chart-empty">Data unavailable</div>;
  }

  const chartData = {
    labels: data.map((item) => item.category),
    datasets: [
      {
        data: data.map((item) => item.total),
        backgroundColor: [
          "#111827",
          "#3b82f6",
          "#8b5cf6",
          "#ec4899",
          "#f59e0b",
          "#10b981",
          "#6366f1"
        ],
        borderColor: "#ffffff",
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "75%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          font: { size: 12, weight: 600 },
          padding: 16
        }
      },
      tooltip: {
        callbacks: {
          label(context) {
            return `${context.label}: ${formatCurrency(context.parsed)}`;
          }
        }
      }
    }
  };

  return (
    <div className="modern-card">
      <h2 className="chart-title">Distribution</h2>
      <div className="chart-wrap">
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  );
}

export default CategoryDonutChart;
