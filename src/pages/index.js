import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslation } from "../hooks/useTranslation";

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      emoji: "📖",
      title: "Quran",
      description: "Read Quran with AI assistant and tajweed rules",
      href: "/quran",
      color: "from-blue-500 to-cyan-500",
    },
    {
      emoji: "🕐",
      title: "Prayer Times",
      description: "Accurate prayer schedules with countdown",
      href: "/prayer",
      color: "from-orange-500 to-red-500",
    },
    {
      emoji: "📊",
      title: "Ramadan Tracker",
      description: "Track your daily worship during Ramadan",
      href: "/tracker",
      color: "from-green-500 to-emerald-500",
    },
    {
      emoji: "🧭",
      title: "Qibla Finder",
      description: "Find accurate direction to Kaaba",
      href: "/qibla",
      color: "from-purple-500 to-pink-500",
    },
    {
      emoji: "💰",
      title: "Zakat Calculator",
      description: "Calculate your zakat in local currency",
      href: "/zakat",
      color: "from-yellow-500 to-amber-500",
    },
    {
      emoji: "📿",
      title: "Digital Tasbih",
      description: "Digital dhikr counter with history",
      href: "/tasbih",
      color: "from-indigo-500 to-purple-500",
    },
    {
      emoji: "🕌",
      title: "Mosque Finder",
      description: "Find nearby mosques and halal restaurants",
      href: "/mosque",
      color: "from-red-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                Nur App
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Minimalist & Smart Muslim Companion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link href={feature.href}>
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 h-full hover:shadow-xl transition-all cursor-pointer">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-4 flex items-center justify-center text-2xl`}
                    >
                      <span>{feature.emoji}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
