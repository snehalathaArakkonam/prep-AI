import { motion } from 'framer-motion'
import { FiCheckCircle, FiCircle, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import useStore from '../../store/appStore'

const TodaysTasks = ({ tasks }) => {
  const { updateGoal, goals } = useStore()

  const handleTaskComplete = (goalId, taskId) => {
    const goal = goals.find(g => g.id === goalId)
    if (goal) {
      const updatedTasks = goal.tasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
      updateGoal(goalId, { tasks: updatedTasks })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900">Today's Tasks</h3>
        <Link
          to="/tasks"
          className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center gap-1"
        >
          View All <FiArrowRight />
        </Link>
      </div>

      <div className="space-y-3">
        {tasks.length > 0 ? (
          tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 p-4 bg-gradient-to-r from-slate-50 to-transparent rounded-lg hover:bg-slate-100 transition-colors group"
            >
              <motion.button
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleTaskComplete(task.goalId, task.id)}
                className="mt-1 flex-shrink-0 text-slate-400 hover:text-indigo-600 transition-colors"
              >
                {task.completed ? (
                  <FiCheckCircle className="text-xl text-green-600" />
                ) : (
                  <FiCircle className="text-xl" />
                )}
              </motion.button>
              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium ${
                    task.completed
                      ? 'line-through text-slate-500'
                      : 'text-slate-900'
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-xs text-slate-500 mt-1">{task.goal}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs font-semibold text-slate-600 bg-white px-2 py-1 rounded-full group-hover:bg-indigo-50">
                  {task.duration}h
                </p>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-600">No tasks for today</p>
            <Link
              to="/schedule"
              className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold mt-2 inline-block"
            >
              Generate a schedule →
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default TodaysTasks
