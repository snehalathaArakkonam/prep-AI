import { useState } from 'react'
import { motion } from 'framer-motion'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { FiChevronLeft, FiChevronRight, FiCalendar } from 'react-icons/fi'
import useStore from '../store/appStore'

const CalendarPage = () => {
  const { schedules } = useStore()
  const [viewMode, setViewMode] = useState('weekly')
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0)

  const schedule = schedules[0] || { tasks: [] }

  const weeks = [
    { label: 'This Week', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    { label: 'Next Week', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  ]

  const handleDragEnd = (result) => {
    if (!result.destination) return
    const updatedTasks = [...schedule.tasks]
    const [removed] = updatedTasks.splice(result.source.index, 1)
    updatedTasks.splice(result.destination.index, 0, removed)
    schedule.tasks = updatedTasks
  }

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Interactive Calendar</h1>
          <p className="text-slate-600 mt-1">Switch between weekly and monthly planning.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('weekly')}
            className={`btn-secondary ${viewMode === 'weekly' ? 'bg-indigo-600 text-white' : ''}`}
          >
            Weekly
          </button>
          <button
            onClick={() => setViewMode('monthly')}
            className={`btn-secondary ${viewMode === 'monthly' ? 'bg-indigo-600 text-white' : ''}`}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div className="card-premium xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <FiCalendar />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">{viewMode === 'weekly' ? 'Weekly Schedule' : 'Monthly Overview'}</h2>
                <p className="text-sm text-slate-500">Drag tasks to reorder and update your focus.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="btn-secondary flex items-center gap-2"
                onClick={() => setCurrentWeekIndex(Math.max(0, currentWeekIndex - 1))}
              >
                <FiChevronLeft />
              </button>
              <button
                className="btn-secondary flex items-center gap-2"
                onClick={() => setCurrentWeekIndex(Math.min(weeks.length - 1, currentWeekIndex + 1))}
              >
                <FiChevronRight />
              </button>
            </div>
          </div>

          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="schedule-tasks">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-4">
                  {schedule.tasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="p-4 rounded-3xl border border-slate-200 bg-slate-50 hover:shadow-lg transition-shadow"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="font-semibold text-slate-900">{task.title}</p>
                              <p className="text-sm text-slate-500 mt-1">{task.subject} • {task.time}</p>
                            </div>
                            <span className="text-sm text-slate-600">{task.duration}h</span>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </motion.div>

        <motion.div className="card-premium">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Calendar Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-indigo-50 rounded-3xl">
              <p className="text-slate-600 text-sm">Focus slots scheduled</p>
              <p className="text-3xl font-bold text-indigo-700">{schedule.tasks.length}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-3xl">
              <p className="text-slate-600 text-sm">Estimated weekly hours</p>
              <p className="text-3xl font-bold text-slate-900">{schedule.tasks.reduce((sum, task) => sum + task.duration, 0)}h</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-3xl">
              <p className="text-slate-600 text-sm">Most active subject</p>
              <p className="text-2xl font-bold text-slate-900">{schedule.tasks[0]?.subject || 'No schedule'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default CalendarPage
