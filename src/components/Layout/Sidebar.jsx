import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiHome,
  FiTarget,
  FiCalendar,
  FiCheckSquare,
  FiBarChart2,
  FiClock,
  FiRotateCcw,
  FiSettings,
  FiBook,
  FiTrendingUp,
  FiX,
} from 'react-icons/fi'
import { AiFillTrophy } from 'react-icons/ai'

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation()

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: FiHome },
    { path: '/goals', label: 'Goals', icon: FiTarget },
    { path: '/schedule', label: 'Schedule', icon: FiCalendar },
    { path: '/calendar', label: 'Calendar', icon: FiCalendar },
    { path: '/tasks', label: 'Tasks', icon: FiCheckSquare },
    { path: '/progress', label: 'Progress', icon: FiBarChart2 },
    { path: '/pomodoro', label: 'Pomodoro', icon: FiClock },
    { path: '/subjects', label: 'Subjects', icon: FiBook },
    { path: '/weekly-review', label: 'Weekly Review', icon: FiTrendingUp },
    { path: '/history', label: 'History', icon: FiRotateCcw },
    { path: '/settings', label: 'Settings', icon: FiSettings },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/30 md:hidden z-40"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        exit={{ x: -300 }}
        transition={{ duration: 0.3 }}
        className="fixed md:static w-64 h-screen bg-white border-r border-slate-200 flex flex-col z-50"
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-200">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">PREP-AI</h1>
              <p className="text-xs text-slate-500">Study Planner</p>
            </div>
          </motion.div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)

            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    active
                      ? 'bg-indigo-50 text-indigo-600 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="text-xl" />
                  <span>{item.label}</span>
                  {active && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-2 h-2 bg-indigo-600 rounded-full"
                    />
                  )}
                </motion.div>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <AiFillTrophy className="text-amber-500" />
              <span className="text-sm font-semibold text-slate-700">Streak</span>
            </div>
            <p className="text-2xl font-bold text-indigo-600">7 Days</p>
            <p className="text-xs text-slate-600 mt-1">Keep it going!</p>
          </motion.div>
        </div>

        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:hidden p-2 hover:bg-slate-100 rounded-lg"
        >
          <FiX className="text-xl" />
        </button>
      </motion.div>
    </>
  )
}

export default Sidebar
