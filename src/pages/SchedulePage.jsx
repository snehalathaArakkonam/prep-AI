import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiRefreshCw, FiDownload, FiPlus, FiPlay, FiRepeat } from 'react-icons/fi'
import useStore from '../store/appStore'
import { generateAISchedule, regenerateSchedule, adjustScheduleWithNaturalLanguage } from '../utils/scheduleGenerator'
import { exportPDF, exportPNG, exportiCal } from '../utils/exportUtils'

const SchedulePage = () => {
  const { goals, schedules, addSchedule, updateSchedule, user } = useStore()
  const [activeSchedule, setActiveSchedule] = useState(schedules[0] || null)
  const [scheduleTasks, setScheduleTasks] = useState(activeSchedule?.tasks || [])
  const [naturalInput, setNaturalInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [regenerateMode, setRegenerateMode] = useState('balanced')

  const scheduleName = activeSchedule?.name || 'Generated plan'

  const handleGenerate = () => {
    setIsGenerating(true)
    const tasks = generateAISchedule(goals, {
      dailyHours: user.preferredHours,
      breakDuration: user.breakDuration,
    })
    const schedule = {
      id: Date.now().toString(),
      name: 'AI Generated Plan',
      createdAt: new Date(),
      tasks,
    }
    addSchedule(schedule)
    setActiveSchedule(schedule)
    setScheduleTasks(tasks)
    setIsGenerating(false)
  }

  const handleRegenerate = () => {
    setIsGenerating(true)
    const tasks = regenerateSchedule(goals, {
      focus: 'balanced',
      intensityLevel: regenerateMode,
    })
    const schedule = {
      id: Date.now().toString(),
      name: `Regenerated Plan (${regenerateMode})`,
      createdAt: new Date(),
      tasks,
    }
    addSchedule(schedule)
    setActiveSchedule(schedule)
    setScheduleTasks(tasks)
    setIsGenerating(false)
  }

  const handleNaturalLanguage = (e) => {
    e.preventDefault()
    const updated = adjustScheduleWithNaturalLanguage(naturalInput, goals, scheduleTasks)
    setScheduleTasks(updated)
    setNaturalInput('')
  }

  const currentSchedule = useMemo(() => ({
    ...activeSchedule,
    tasks: scheduleTasks,
  }), [activeSchedule, scheduleTasks])

  const handleExport = (type) => {
    if (!activeSchedule) return
    if (type === 'pdf') exportPDF(activeSchedule.id, currentSchedule)
    if (type === 'png') exportPNG(activeSchedule.id, activeSchedule.name)
    if (type === 'ical') exportiCal(currentSchedule)
  }

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">AI Schedule Generator</h1>
          <p className="text-slate-600 mt-1">Create an optimized study plan with one click.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleGenerate}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlay /> Generate Schedule
          </button>
          <button
            onClick={handleRegenerate}
            className="btn-secondary flex items-center gap-2"
          >
            <FiRepeat /> Regenerate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div className="card-premium xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{currentSchedule?.name || 'No schedule yet'}</h2>
              <p className="text-sm text-slate-500 mt-1">Created {currentSchedule?.createdAt?.toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleExport('pdf')}
                className="btn-secondary"
              >
                <FiDownload /> PDF
              </button>
              <button
                onClick={() => handleExport('png')}
                className="btn-secondary"
              >
                PNG
              </button>
              <button
                onClick={() => handleExport('ical')}
                className="btn-secondary"
              >
                iCal
              </button>
            </div>
          </div>

          <div id={`schedule-${activeSchedule?.id}`} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentSchedule?.tasks?.map((task) => (
                <motion.div
                  key={task.id}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-3xl bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-900">{task.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{task.subject}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-600">{task.time}</p>
                      <p className="text-xs text-slate-500 mt-1">{task.duration}h session</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div className="card-premium space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Regeneration Mode</h3>
            <span className="text-xs uppercase tracking-[.18em] text-indigo-600 font-semibold">Smart</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {['light', 'medium', 'intensive'].map((mode) => (
              <button
                key={mode}
                onClick={() => setRegenerateMode(mode)}
                className={`w-full text-left px-4 py-3 rounded-2xl border transition-colors ${
                  regenerateMode === mode
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold capitalize">{mode}</span>
                  {regenerateMode === mode && <FiCheckCircle />}
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  {mode === 'light'
                    ? 'Easy pace and longer breaks.'
                    : mode === 'medium'
                    ? 'Balanced workload and focus.'
                    : 'Intensive sessions with shorter breaks.'}
                </p>
              </button>
            ))}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Smart Hint</h4>
            <p className="text-sm text-slate-600">
              The AI generator customizes tasks by difficulty, deadlines, and your preferred study rhythm.
            </p>
          </div>

          <div className="mt-4">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Smart Schedule Adjust</h4>
            <form onSubmit={handleNaturalLanguage} className="space-y-3">
              <input
                type="text"
                className="input-field"
                placeholder="Add 2 hours to Physics"
                value={naturalInput}
                onChange={(e) => setNaturalInput(e.target.value)}
              />
              <button type="submit" className="w-full btn-primary py-3">
                Apply Adjustment
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default SchedulePage
