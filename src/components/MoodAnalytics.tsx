
"use client";

import { useEffect, useState } from "react";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

type MoodEntry = {
  id: string;
  timestamp: Date;
  sentiment: number; // -1 to 1
  text: string;
};

export function MoodAnalytics() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMoodData();
  }, []);

  const fetchMoodData = async () => {
    try {
      const q = query(collection(db, "mood_entries"), orderBy("timestamp", "desc"), limit(30));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: (doc.data() as any).timestamp?.toDate() || new Date()
      })) as MoodEntry[];
      setEntries(data);
    } catch (error) {
      console.error("Mood data fetch failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-gray-400 text-sm">Loading insights...</div>;
  if (!entries.length) return <div className="text-gray-400 text-sm">No sessions yet</div>;

  const labels = entries.slice(0, 10).map(e => e.timestamp.toLocaleDateString());
  const data = {
    labels,
    datasets: [{
      label: 'Mood Score',
      data: entries.slice(0, 10).map(e => e.sentiment),
      borderColor: '#FBBF24',
      backgroundColor: 'rgba(251, 191, 36, 0.1)',
      tension: 0.4,
      fill: true,
      pointRadius: 6,
      pointHoverRadius: 8,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#9CA3AF', font: { size: 12 } } },
      tooltip: { backgroundColor: 'rgba(17, 24, 39, 0.95)', titleColor: '#FBBF24', bodyColor: '#E5E7EB' }
    },
    scales: {
      y: {
        min: -1,
        max: 1,
        ticks: { color: '#9CA3AF' },
        grid: { color: 'rgba(75, 85, 99, 0.2)' }
      },
      x: {
        ticks: { color: '#9CA3AF', maxRotation: 0 },
        grid: { color: 'rgba(75, 85, 99, 0.1)' }
      }
    }
  };

  const avgMood = entries.reduce((sum, e) => sum + e.sentiment, 0) / entries.length;
  const trend = avgMood > 0 ? 'uplifting' : avgMood < -0.2 ? 'challenging' : 'steady';

  return (
    <div className="space-y-6">
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="bg-gray-900/50 border border-gold-500/30 rounded-xl p-4">
          <div className="text-2xl font-bold text-gold-400">{Math.round(avgMood * 50 + 50)}%</div>
          <div className="text-gray-400">Avg positivity</div>
        </div>
        <div className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-4">
          <div className="font-semibold">{trend}</div>
          <div className="text-gray-400 text-xs">Recent trend</div>
        </div>
        <div className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-4">
          <div className="font-semibold">{entries.length}</div>
          <div className="text-gray-400 text-xs">Sessions</div>
        </div>
      </div>

      <div className="text-xs text-gray-400 text-center">
        Your emotional journey with Lyra, mapped over time
      </div>
    </div>
  );
}
