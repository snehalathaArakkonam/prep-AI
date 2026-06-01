import { motion } from 'framer-motion'
import { FiRefreshCw } from 'react-icons/fi'
import { useState } from 'react'
import useStore from '../../store/appStore'

const MotivationalQuote = ({ quote: initialQuote }) => {
  const { getMotivationalQuote } = useStore()
  const [quote, setQuote] = useState(initialQuote)
  const [isRotating, setIsRotating] = useState(false)

  const handleNewQuote = () => {
    setIsRotating(true)
    setTimeout(() => {
      setQuote(getMotivationalQuote())
      setIsRotating(false)
    }, 600)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium bg-gradient-to-br from-indigo-50 to-purple-50 border-0"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900">Daily Inspiration</h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNewQuote}
          className="p-2 hover:bg-white rounded-lg transition-colors"
        >
          <FiRefreshCw
            className={`text-indigo-600 ${isRotating ? 'animate-spin' : ''}`}
          />
        </motion.button>
      </div>
      <motion.div
        key={quote}
        initial={{ opacity: 0, rotateY: -90 }}
        animate={{ opacity: 1, rotateY: 0 }}
        exit={{ opacity: 0, rotateY: 90 }}
        transition={{ duration: 0.6 }}
        style={{ perspective: 1000 }}
      >
        <p className="text-lg font-semibold text-slate-900 mb-3 italic">
          "{quote}"
        </p>
        <p className="text-sm text-slate-600">
          Remember, every day is a new opportunity to reach your goals!
        </p>
      </motion.div>
    </motion.div>
  )
}

export default MotivationalQuote
