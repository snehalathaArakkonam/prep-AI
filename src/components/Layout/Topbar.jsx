import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiBell, FiLogOut, FiUser, FiMoon, FiSun } from 'react-icons/fi'
import useStore from '../../store/appStore'

const Topbar = ({ onMenuClick, onLogout }) => {
  const { user, updateUserProfile, setTheme } = useStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const toggleTheme = () => {
    const newTheme = user.theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    document.body.classList.toggle('dark', newTheme === 'dark')
  }

  const notifications = [
    { id: 1, title: 'Break time!', message: 'Time to take a 5-minute break', time: '2 min ago' },
    { id: 2, title: 'Goal reminder', message: 'Physics goal deadline in 5 days', time: '1 hour ago' },
    { id: 3, title: 'Streak alert', message: 'Keep your 7-day streak alive!', time: 'Today' },
  ]

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30"
    >
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors md:hidden"
        >
          <FiMenu className="text-xl" />
        </button>
        <h2 className="text-xl font-bold text-slate-900 hidden md:block">
          Welcome back, {user.name.split(' ')[0]}!
        </h2>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors relative"
          >
            <FiBell className="text-xl text-slate-700" />
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
            />
          </motion.button>

          {/* Notification Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-lg p-4 z-50"
              >
                <h3 className="font-semibold text-slate-900 mb-4">Notifications</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      whileHover={{ x: 4 }}
                      className="p-3 border border-slate-100 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <p className="font-medium text-slate-900">{notif.title}</p>
                      <p className="text-sm text-slate-600">{notif.message}</p>
                      <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          title="Toggle theme"
        >
          {user.theme === 'light' ? (
            <FiMoon className="text-xl text-slate-700" />
          ) : (
            <FiSun className="text-xl text-slate-700" />
          )}
        </motion.button>

        {/* User menu */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 px-3 py-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm font-medium text-slate-900 hidden md:inline">
              {user.name}
            </span>
          </motion.button>

          {/* User Dropdown */}
          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden z-50"
              >
                <Link to="/profile">
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 border-b border-slate-100 transition-colors cursor-pointer"
                  >
                    <FiUser className="text-slate-600" />
                    <span className="text-sm text-slate-900">Profile</span>
                  </motion.div>
                </Link>

                <motion.button
                  whileHover={{ x: 4 }}
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
                >
                  <FiLogOut className="text-lg" />
                  <span className="text-sm font-medium">Logout</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export default Topbar
