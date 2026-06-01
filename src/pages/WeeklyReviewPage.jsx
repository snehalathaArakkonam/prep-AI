import { motion } from 'framer-motion'
import { FiCompass, FiStar, FiActivity, FiCalendar } from 'react-icons/fi'
import useStore from '../store/appStore'
import { getStudyStats, getWeeklyStats } from '../utils/scheduleGenerator'

const WeeklyReviewPage = () => {
  const { goals, sessions, user } = useStore()
  const stats = getStudyStats(sessions)
  const weekly = getWeeklyStats(sessions)

  return (
    <motion.div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Weekly Review Summary</h1>
        <p className="text-slate-600 mt-1">A premium summary of your recent progress and study habits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="card-premium">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-3xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <FiActivity />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Focused Hours</h2>
              <p className="text-slate-600 text-sm">Time spent this week</p>
            </div>
          </div>
          <p className="text-4xl font-bold text-slate-900">{stats.totalHours}h</p>
        </motion.div>

        <motion.div className="card-premium">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <FiStar />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Study Streak</h2>
              <p className="text-slate-600 text-sm">Days of consecutive study</p>
            </div>
          </div>
          <p className="text-4xl font-bold text-slate-900">{user.streakDays} days</p>
        </motion.div>

        <motion.div className="card-premium">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-3xl bg-pink-100 text-pink-700 flex items-center justify-center">
              <FiCompass />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Goal Completion</h2>
              <p className="text-slate-600 text-sm">Average progress across goals</p>
            </div>
          </div>
          <p className="text-4xl font-bold text-slate-900">{Math.round(goals.reduce((sum, g) => sum + (g.completedHours / g.totalHours), 0) / goals.length * 100)}%</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div className="card-premium">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Weekly Activity</h2>
            <span className="text-xs uppercase tracking-[.2em] text-slate-500 font-semibold">Trend</span>
          </div>
          <div className="space-y-3">
            {weekly.map((item) => (
              <div key={item.day} className="flex items-center justify-between p-4 rounded-3xl bg-slate-50 border border-slate-200">
                <span className="text-sm text-slate-700">{item.day}</span>
                <span className="font-semibold text-slate-900">{item.hours}h</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="card-premium">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">What to Focus On</h2>
            <span className="text-xs uppercase tracking-[.2em] text-indigo-600 font-semibold">Tips</span>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-3xl bg-indigo-50 border border-indigo-100">
              <p className="text-sm text-slate-700">Keep your next study session concise and focused on the subject you are currently behind in.</p>
            </div>
            <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200">
              <p className="text-sm text-slate-700">Rotate subjects each day and plan short review sessions to retain information longer.</p>
            </div>
            <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200">
              <p className="text-sm text-slate-700">Use Pomodoro breaks to recharge and avoid fatigue during longer study blocks.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default WeeklyReviewPage
