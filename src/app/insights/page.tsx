"use client";
import { MoodAnalytics } from "@/components/MoodAnalytics";
import { EchoMascot } from "@/components/EchoMascot";
import { HoloCard } from "@/components/ui/HoloCard";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function InsightsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(251,191,36,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Hero Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gold-400 via-white to-gold-400 bg-clip-text text-transparent mb-6">
            Your Emotional Map
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Lyra charts your emotional journey. Patterns emerge. Insights await.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <HoloCard className="p-8 h-[500px]">
              <MoodAnalytics />
            </HoloCard>
          </motion.div>

          {/* Insights Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <HoloCard className="p-8 h-[500px] flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gold-400 mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
                  Live Patterns
                </h3>
                <ul className="space-y-4 text-gray-300 mb-8">
                  <li className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-xl">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span>3x more positive after weekends</span>
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-xl">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                    <span>Steady mood during evening chats</span>
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-xl">
                    <div className="w-2 h-2 bg-red-400 rounded-full" />
                    <span>Dips correlate with longer sessions</span>
                  </li>
                </ul>
              </div>

              <motion.button
                onClick={() => router.push('/session')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 px-6 py-4 rounded-2xl font-bold text-lg shadow-2xl border-2 border-gold-500/50"
              >
                New Reflection Session
              </motion.button>
            </HoloCard>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="grid md:grid-cols-3 gap-4 mt-12">
          <HoloCard className="p-6 text-center">
            <div className="text-3xl font-black text-gold-400">127</div>
            <div className="text-gray-400 text-sm mt-1">Messages</div>
          </HoloCard>
          <HoloCard className="p-6 text-center">
            <div className="text-3xl font-black text-green-400">+14%</div>
            <div className="text-gray-400 text-sm mt-1">Mood Trend</div>
          </HoloCard>
          <HoloCard className="p-6 text-center">
            <div className="text-3xl font-black text-blue-400">7 days</div>
            <div className="text-gray-400 text-sm mt-1">Streak</div>
          </HoloCard>
        </div>
      </div>

      <EchoMascot />
    </main>
  );
}
