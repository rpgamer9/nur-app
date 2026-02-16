import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatBubbleLeftIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useTranslation } from '../../hooks/useTranslation'
import { getAIInsight } from '../../utils/api'

export default function AyahCard({ number, text, translation, surahName }) {
  const [showAI, setShowAI] = useState(false)
  const [aiInsight, setAiInsight] = useState('')
  const [loading, setLoading] = useState(false)
  const { t } = useTranslation()

  const handleAskAI = async () => {
    setLoading(true)
    const insight = await getAIInsight(text, `${surahName} - Ayat ${number}`)
    setAiInsight(insight.text)
    setLoading(false)
    setShowAI(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {t('quran.ayah')} {number}
        </span>
        <button
          onClick={handleAskAI}
          disabled={loading}
          className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
        >
          <ChatBubbleLeftIcon className="w-5 h-5" />
          <span className="text-sm">{t('quran.askAI')}</span>
        </button>
      </div>

      <p className="text-2xl font-arabic text-right leading-loose mb-4 text-gray-900 dark:text-white">
        {text}
      </p>
      
      <p className="text-gray-600 dark:text-gray-300 italic">
        {translation}
      </p>

      <AnimatePresence>
        {showAI && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl relative"
          >
            <button
              onClick={() => setShowAI(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
            <h4 className="font-medium text-primary-700 dark:text-primary-300 mb-2">
              {t('quran.aiExplanation')}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {loading ? t('common.loading') : aiInsight}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}