import { motion } from 'framer-motion'
import { FiAlertCircle, FiCheckCircle, FiTrendingDown } from 'react-icons/fi'
import useStore from '../../store/appStore'
import { getSmartSuggestions } from '../../utils/scheduleGenerator'

const SmartSuggestions = () => {
  const { goals, sessions } = useStore()
  const suggestions = getSmartSuggestions(goals, sessions)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium"
    >
      <h3 className="text-lg font-bold text-slate-900 mb-4">Smart Suggestions</h3>
      <div className="space-y-3">
        {suggestions.length > 0 ? (
          suggestions.map((suggestion) => (
            <motion.div
              key={suggestion.id}
              whileHover={{ x: 4 }}
              className={`p-4 rounded-lg border-l-4 ${
                suggestion.type === 'warning'
                  ? 'bg-amber-50 border-amber-400'
                  : suggestion.type === 'danger'
                  ? 'bg-red-50 border-red-400'
                  : 'bg-green-50 border-green-400'
              }`}
            >
              <div className="flex items-start gap-3">
                {suggestion.type === 'warning' ? (
                  <FiAlertCircle className="text-amber-600 text-lg mt-0.5" />
                ) : suggestion.type === 'success' ? (
                  <FiCheckCircle className="text-green-600 text-lg mt-0.5" />
                ) : (
                  <FiTrendingDown className="text-red-600 text-lg mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{suggestion.title}</p>
                  <p className="text-sm text-slate-600 mt-1">{suggestion.message}</p>
                  <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-2">
                    {suggestion.action} →
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-600">No suggestions at the moment</p>
            <p className="text-sm text-slate-500 mt-1">Keep up with your goals!</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default SmartSuggestions
