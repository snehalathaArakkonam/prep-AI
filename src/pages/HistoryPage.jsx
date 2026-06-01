import { motion } from 'framer-motion'
import { FiRepeat, FiDownload } from 'react-icons/fi'
import useStore from '../store/appStore'
import { exportPDF, exportPNG, exportiCal } from '../utils/exportUtils'

const HistoryPage = () => {
  const { schedules, updateSchedule } = useStore()

  const handleReuse = (schedule) => {
    updateSchedule(schedule.id, { createdAt: new Date() })
    window.alert(`Reusing schedule: ${schedule.name}`)
  }

  const handleExport = (schedule, type) => {
    if (type === 'pdf') exportPDF(schedule.id, schedule)
    if (type === 'png') exportPNG(schedule.id, schedule.name)
    if (type === 'ical') exportiCal(schedule)
  }

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Schedule History</h1>
          <p className="text-slate-600 mt-1">Review and reuse past plans instantly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {schedules.map((schedule) => (
          <motion.div
            key={schedule.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-premium"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{schedule.name}</h2>
                <p className="text-sm text-slate-500 mt-1">Created {schedule.createdAt.toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">{schedule.tasks.length} tasks</p>
              </div>
            </div>
            <div className="space-y-3 mb-4">
              {schedule.tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="p-4 rounded-3xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">{task.title}</p>
                      <p className="text-sm text-slate-500 mt-1">{task.subject}</p>
                    </div>
                    <span className="text-xs text-slate-500">{task.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleReuse(schedule)}
                className="btn-primary flex items-center gap-2"
              >
                <FiRepeat /> Reuse Plan
              </button>
              <button
                onClick={() => handleExport(schedule, 'pdf')}
                className="btn-secondary"
              >
                PDF
              </button>
              <button
                onClick={() => handleExport(schedule, 'png')}
                className="btn-secondary"
              >
                PNG
              </button>
              <button
                onClick={() => handleExport(schedule, 'ical')}
                className="btn-secondary"
              >
                iCal
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default HistoryPage
