import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { FiTrendingUp, FiZap, FiAward, FiCalendar, FiArrowRight } from 'react-icons/fi'
import { AiFillTrophy } from 'react-icons/ai'
import { Link } from 'react-router-dom'
import useStore from '../store/appStore'
import { getWeeklyStats, getStudyStats } from '../utils/scheduleGenerator'
import SmartSuggestions from '../components/Dashboard/SmartSuggestions'
import MotivationalQuote from '../components/Dashboard/MotivationalQuote'
import TodaysTasks from '../components/Dashboard/TodaysTasks'

const Dashboard = () => {
  const { user, goals, sessions, getTodayTasks, getOverallProgress, getMotivationalQuote } = useStore()
  const [weeklyData, setWeeklyData] = useState([])
  const [subjectData, setSubjectData] = useState([])
  const [stats, setStats] = useState(null)

  useEffect(() => {
    // Calculate weekly data
    const weekly = getWeeklyStats(sessions)
    setWeeklyData(weekly)

    // Calculate subject distribution
    const studyStats = getStudyStats(sessions)
    const subjectArray = Object.entries(studyStats.bySubject).map(([subject, minutes]) => ({
      name: subject,
      value: parseFloat((minutes / 60).toFixed(1)),
    }))
    setSubjectData(subjectArray)

    setStats(studyStats)
  }, [sessions])

  const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6']
  const overallProgress = getOverallProgress()
  const quote = getMotivationalQuote()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Welcome back, {user.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-slate-600">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Overall Progress */}
        <motion.div
          whileHover={{ y: -4 }}
          className="card-premium flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-lg flex items-center justify-center">
            <div className="relative w-12 h-12">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="8"
                  strokeDasharray="282.7"
                  strokeDashoffset={282.7 * (1 - overallProgress / 100)}
                  strokeLinecap="round"
                  animate={{ strokeDashoffset: 282.7 * (1 - overallProgress / 100) }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-indigo-600">{overallProgress}%</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-slate-600 text-sm">Overall Progress</p>
            <p className="text-2xl font-bold text-slate-900">{overallProgress}%</p>
            <p className="text-xs text-slate-500 mt-1">All goals combined</p>
          </div>
        </motion.div>

        {/* Streak */}
        <motion.div
          whileHover={{ y: -4 }}
          className="card-premium flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center">
            <AiFillTrophy className="text-3xl text-amber-500" />
          </div>
          <div>
            <p className="text-slate-600 text-sm">Current Streak</p>
            <p className="text-2xl font-bold text-slate-900">{user.streakDays} Days</p>
            <p className="text-xs text-slate-500 mt-1">Keep it going!</p>
          </div>
        </motion.div>

        {/* Study Hours */}
        <motion.div
          whileHover={{ y: -4 }}
          className="card-premium flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
            <FiZap className="text-3xl text-green-600" />
          </div>
          <div>
            <p className="text-slate-600 text-sm">Total Study Hours</p>
            <p className="text-2xl font-bold text-slate-900">{stats?.totalHours || 0}h</p>
            <p className="text-xs text-slate-500 mt-1">{stats?.sessionCount || 0} sessions</p>
          </div>
        </motion.div>

        {/* Goals Tracking */}
        <motion.div
          whileHover={{ y: -4 }}
          className="card-premium flex items-center gap-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
            <FiTrendingUp className="text-3xl text-purple-600" />
          </div>
          <div>
            <p className="text-slate-600 text-sm">Active Goals</p>
            <p className="text-2xl font-bold text-slate-900">{goals.length}</p>
            <p className="text-xs text-slate-500 mt-1">In progress</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weekly Study Chart */}
          <motion.div variants={itemVariants} className="card-premium">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Weekly Study Hours</h3>
              <Link
                to="/progress"
                className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center gap-1"
              >
                View More <FiArrowRight />
              </Link>
            </div>
            {weeklyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="hours" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-slate-500">
                No data yet. Start studying!
              </div>
            )}
          </motion.div>

          {/* Today's Tasks */}
          <TodaysTasks tasks={getTodayTasks()} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Motivational Quote */}
          <MotivationalQuote quote={quote} />

          {/* Subject Distribution */}
          <motion.div variants={itemVariants} className="card-premium">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Time by Subject</h3>
            {subjectData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={subjectData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}h`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-250 flex items-center justify-center text-slate-500">
                No study sessions yet
              </div>
            )}
            <div className="mt-4 space-y-2">
              {subjectData.map((subject, index) => (
                <div key={subject.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm text-slate-700">{subject.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900">{subject.value}h</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Smart Suggestions */}
          <SmartSuggestions />
        </div>
      </div>
    </motion.div>
  )
}

export default Dashboard
