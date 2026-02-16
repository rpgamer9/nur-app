import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslation } from "../hooks/useTranslation";
import {
  BookOpenIcon,
  ClockIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: BookOpenIcon,
      title: "quran.title", // Gunakan key dari translation
      description: "quran.aiDescription", // Tambahkan key baru di translation
      href: "/quran",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: ClockIcon,
      title: "prayer.title",
      description: "prayer.description", // Tambahkan key baru
      href: "/prayer",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: CheckCircleIcon,
      title: "tracker.title",
      description: "tracker.description", // Tambahkan key baru
      href: "/tracker",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-800 dark:to-gray-900" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                {t("app.name")}
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              {t("app.tagline")}
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/quran">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-700 transition-colors"
                >
                  {t("home.startReading")} {/* Tambahkan key baru */}
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            {t("home.features")} {/* Tambahkan key baru */}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <Link href={feature.href}>
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-8 h-full hover:shadow-xl transition-shadow">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-6 group-hover:scale-110 transition-transform`}
                    >
                      <feature.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                      {t(feature.title)}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {t(feature.description)}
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
