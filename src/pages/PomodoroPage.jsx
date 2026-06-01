import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiPlay, FiPause, FiRefreshCw, FiBell, FiMaximize2 } from 'react-icons/fi'
import useStore from '../store/appStore'
import { playNotificationSound, sendNotification } from '../utils/notificationUtils'

const PomodoroPage = () => {
  const { user, addSession } = useStore()
  const [isRunning, setIsRunning] = useState(false)
  const [isFocusMode, setIsFocusMode] = useState(false)
  const [sessionType, setSessionType] = useState('work')
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [completedCycles, setCompletedCycles] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          handleSessionComplete()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  useEffect(() => {
    if (!isFocusMode) return
    document.body.style.backgroundColor = '#111827'
    document.body.style.color = '#f8fafc'
    return () => {
      document.body.style.backgroundColor = ''
      document.body.style.color = ''
    }
  }, [isFocusMode])

  const switchSession = (type) => {
    const duration = type === 'work' ? 25 * 60 : user.breakDuration * 60
    setSessionType(type)
    setTimeLeft(duration)
    setIsRunning(false)
  }

  const handleStartPause = () => {
    setIsRunning((prev) => !prev)
  }

  const handleReset = () => {
    switchSession(sessionType)
    setCompletedCycles(0)
    setIsRunning(false)
  }

  const handleSessionComplete = () => {
    playNotificationSound()
    sendNotification('PREP-AI Pomodoro', {
      body: sessionType === 'work' ? 'Great job! Time for a break.' : 'Break complete. Ready for your next session?'
    })
    
    if (sessionType === 'work') {
      addSession({ subject: 'Pomodoro Focus', duration: 25, completed: true })
      setCompletedCycles((prev) => prev + 1)
      switchSession('break')
      setIsRunning(true)
    } else {
      switchSession('work')
      setIsRunning(false)
    }
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Pomodoro Timer</h1>
          <p className="text-slate-600 mt-1">Stay focused with work and break sessions.</p>
        </div>
        <button
          onClick={() => setIsFocusMode((prev) => !prev)}
          className="btn-primary flex items-center gap-2"
        >
          <FiMaximize2 /> {isFocusMode ? 'Exit Focus Mode' : 'Focus Mode'}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">{sessionType === 'work' ? 'Work Session' : 'Break Session'}</h2>
              <p className="text-slate-600 mt-2">{sessionType === 'work' ? 'Focus on a single task and avoid distractions.' : 'Use this short break to recharge.'}</p>
              <div className="mt-8 text-center">
                <p className="text-6xl font-bold text-slate-900 tracking-tight">{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}</p>
                <p className="text-sm text-slate-500 mt-3">{completedCycles} completed cycle(s)</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleStartPause}
                className="btn-primary flex-1 py-3 flex items-center justify-center gap-2"
              >
                {isRunning ? <FiPause /> : <FiPlay />} {isRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={handleReset}
                className="btn-secondary flex-1 py-3"
              >
                <FiRefreshCw /> Reset
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Session Controls</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => switchSession('work')}
                  className={`py-3 rounded-2xl ${sessionType === 'work' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'}`}
                >
                  Work
                </button>
                <button
                  onClick={() => switchSession('break')}
                  className={`py-3 rounded-2xl ${sessionType === 'break' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-700 border border-slate-200'}`}
                >
                  Break
                </button>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Timer Settings</h3>
              <div className="space-y-3 text-sm text-slate-600">
                <p>Preferred daily focus: {user.preferredHours} hours</p>
                <p>Break duration: {user.breakDuration} minutes</p>
                <p>Notifications: {user.notificationsEnabled ? 'Enabled' : 'Disabled'}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default PomodoroPage
