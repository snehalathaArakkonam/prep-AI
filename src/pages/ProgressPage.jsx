import { motion } from 'framer-motion'
import { FiBarChart2, FiTrendingUp, FiChevronRight } from 'react-icons/fi'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import useStore from '../store/appStore'
import { getStudyStats } from '../utils/scheduleGenerator'

const ProgressPage = () => {
  const { goals, sessions } = useStore()
  const stats = getStudyStats(sessions)
  const subjectData = Object.entries(stats.bySubject).map(([name, minutes]) => ({ name, value: parseFloat((minutes / 60).toFixed(1)) }))
  const lineData = sessions.map((session) => ({
    name: new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    hours: parseFloat((session.duration / 60).toFixed(1)),
  }))

  const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Progress Tracker</h1>
          <p className="text-slate-600 mt-1">Visualize your study patterns and completion metrics.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <FiTrendingUp /> Review Insights
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="card-premium lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Study Hours Trend</h2>
              <p className="text-sm text-slate-500">Track your hours over recent sessions.</p>
            </div>
            <span className="text-xs uppercase tracking-[.2em] text-indigo-600 font-semibold">
              Live
            </span>
          </div>
          {lineData.length ? (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                />
                <Line type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-80 flex items-center justify-center text-slate-500">No session data available</div>
          )}
        </motion.div>

        <motion.div className="card-premium space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Subject Distribution</h2>
            {subjectData.length ? (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={subjectData} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={2}>
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}h`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-500">Add study sessions to see your distribution.</div>
            )}
          </div>

          <div className="space-y-4">
            {goals.map((goal) => {
              const percent = Math.round((goal.completedHours / goal.totalHours) * 100)
              return (
                <div key={goal.id}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-slate-700">{goal.subject}</p>
                    <p className="text-sm font-semibold text-slate-900">{percent}%</p>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      <motion.div className="card-premium p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">Weekly Highlights</h2>
          <span className="text-xs uppercase tracking-[.2em] text-slate-500 font-semibold">Summary</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 rounded-3xl">
            <p className="text-sm text-slate-500">Total Hours</p>
            <p className="text-3xl font-bold text-slate-900">{stats.totalHours}h</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-3xl">
            <p className="text-sm text-slate-500">Sessions</p>
            <p className="text-3xl font-bold text-slate-900">{stats.sessionCount}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-3xl">
            <p className="text-sm text-slate-500">Average Session</p>
            <p className="text-3xl font-bold text-slate-900">{stats.averageSession}m</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProgressPage
