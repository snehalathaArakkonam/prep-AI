import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Derive display name from email
const deriveNameFromEmail = (email) => {
  if (!email) return 'User'
  const localPart = email.split('@')[0]
  const parts = localPart.split('.')
  return parts
    .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ')
}

// Get default user from localStorage
const getDefaultUser = () => {
  const savedUser = localStorage.getItem('prep-ai-user')
  if (savedUser) {
    try {
      return JSON.parse(savedUser)
    } catch (e) {
      console.error('Error parsing saved user:', e)
    }
  }
  return null
}

// Generate mock data
const generateMockData = () => {
  const savedUser = getDefaultUser()
  return {
    user: savedUser || {
      id: '1',
      name: 'User',
      email: '',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      preferredHours: 8,
      breakDuration: 5,
      notificationsEnabled: true,
      theme: 'light',
      streakDays: 0,
      joinDate: new Date(),
    },
    subjects: [
      { id: '1', name: 'Mathematics', color: '#6366f1', topics: ['Algebra', 'Calculus', 'Geometry'] },
      { id: '2', name: 'Physics', color: '#ec4899', topics: ['Mechanics', 'Thermodynamics', 'Waves'] },
      { id: '3', name: 'Chemistry', color: '#f59e0b', topics: ['Organic', 'Inorganic', 'Biochemistry'] },
      { id: '4', name: 'Biology', color: '#10b981', topics: ['Genetics', 'Ecology', 'Cellular Biology'] },
      { id: '5', name: 'English', color: '#3b82f6', topics: ['Grammar', 'Literature', 'Writing'] },
    ],
    goals: [
      {
        id: '1',
        subject: 'Mathematics',
        totalHours: 40,
        completedHours: 25,
        deadline: new Date('2024-06-30'),
        difficulty: 'Hard',
        priority: 'High',
        createdAt: new Date('2024-05-01'),
        tasks: [
          { id: '1', title: 'Solve algebra problems', duration: 2, completed: true },
          { id: '2', title: 'Study calculus derivatives', duration: 3, completed: true },
          { id: '3', title: 'Practice geometry proofs', duration: 2, completed: false },
        ]
      },
      {
        id: '2',
        subject: 'Physics',
        totalHours: 30,
        completedHours: 15,
        deadline: new Date('2024-06-30'),
        difficulty: 'Medium',
        priority: 'High',
        createdAt: new Date('2024-05-05'),
        tasks: [
          { id: '3', title: 'Review mechanics', duration: 2, completed: true },
          { id: '4', title: 'Solve motion problems', duration: 3, completed: false },
        ]
      },
      {
        id: '3',
        subject: 'Chemistry',
        totalHours: 25,
        completedHours: 10,
        deadline: new Date('2024-07-15'),
        difficulty: 'Medium',
        priority: 'Medium',
        createdAt: new Date('2024-05-10'),
        tasks: []
      },
    ],
    schedules: [
      {
        id: '1',
        name: 'Weekly Study Plan',
        createdAt: new Date('2024-05-29'),
        tasks: [
          { id: '1', title: 'Mathematics - Algebra', subject: 'Mathematics', duration: 2, time: '09:00', completed: false },
          { id: '2', title: 'Physics - Mechanics', subject: 'Physics', duration: 1.5, time: '11:00', completed: false },
          { id: '3', title: 'Chemistry - Organic', subject: 'Chemistry', duration: 2, time: '14:00', completed: false },
        ]
      },
      {
        id: '2',
        name: 'Intensive Study Plan',
        createdAt: new Date('2024-05-28'),
        tasks: [
          { id: '4', title: 'Mathematics - Calculus', subject: 'Mathematics', duration: 3, time: '08:00', completed: false },
          { id: '5', title: 'Physics - Thermodynamics', subject: 'Physics', duration: 2.5, time: '11:30', completed: false },
          { id: '6', title: 'Biology - Genetics', subject: 'Biology', duration: 2, time: '15:00', completed: false },
        ]
      },
    ],
    sessions: [
      { id: '1', subject: 'Mathematics', duration: 120, date: new Date('2024-05-29'), completed: true },
      { id: '2', subject: 'Physics', duration: 90, date: new Date('2024-05-29'), completed: true },
      { id: '3', subject: 'Chemistry', duration: 60, date: new Date('2024-05-28'), completed: true },
      { id: '4', subject: 'Mathematics', duration: 150, date: new Date('2024-05-28'), completed: true },
    ],
    achievements: [
      { id: '1', title: 'Week Warrior', description: 'Complete 7 consecutive days of study', earned: true, date: new Date('2024-05-29') },
      { id: '2', title: 'Speed Demon', description: 'Complete 5 study sessions in a day', earned: false, progress: 3 },
      { id: '3', title: 'Subject Master', description: 'Complete 100 hours in one subject', earned: false, progress: 25 },
    ]
  }
}

const reviveDate = (key, value) => {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) {
    return new Date(value)
  }
  return value
}

const useStore = create(
  persist(
    (set, get) => ({
      ...generateMockData(),
      
      // User actions
      setUser: (userData) => {
        const user = {
          id: userData.id || Date.now().toString(),
          name: userData.name || deriveNameFromEmail(userData.email),
          email: userData.email,
          avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email || 'user'}`,
          preferredHours: userData.preferredHours || 8,
          breakDuration: userData.breakDuration || 5,
          notificationsEnabled: userData.notificationsEnabled !== undefined ? userData.notificationsEnabled : true,
          theme: userData.theme || 'light',
          streakDays: userData.streakDays || 0,
          joinDate: userData.joinDate || new Date(),
        }
        localStorage.setItem('prep-ai-user', JSON.stringify(user))
        set((state) => ({ user }))
      },
      
      updateUserProfile: (updates) => set((state) => {
        const updatedUser = { ...state.user, ...updates }
        localStorage.setItem('prep-ai-user', JSON.stringify(updatedUser))
        return { user: updatedUser }
      }),
      
      setTheme: (theme) => set((state) => ({
        user: { ...state.user, theme }
      })),
      
      // Goal actions
      addGoal: (goal) => set((state) => ({
        goals: [...state.goals, { ...goal, id: Date.now().toString(), createdAt: new Date(), tasks: [] }]
      })),
      
      updateGoal: (id, updates) => set((state) => ({
        goals: state.goals.map(goal => goal.id === id ? { ...goal, ...updates } : goal)
      })),
      
      deleteGoal: (id) => set((state) => ({
        goals: state.goals.filter(goal => goal.id !== id)
      })),
      
      // Schedule actions
      addSchedule: (schedule) => set((state) => ({
        schedules: [...state.schedules, { ...schedule, id: Date.now().toString(), createdAt: new Date() }]
      })),
      
      updateSchedule: (id, updates) => set((state) => ({
        schedules: state.schedules.map(schedule => schedule.id === id ? { ...schedule, ...updates } : schedule)
      })),
      
      deleteSchedule: (id) => set((state) => ({
        schedules: state.schedules.filter(schedule => schedule.id !== id)
      })),
      
      // Session actions
      addSession: (session) => set((state) => ({
        sessions: [...state.sessions, { ...session, id: Date.now().toString(), date: new Date(), completed: true }]
      })),
      
      // Subject actions
      addSubject: (subject) => set((state) => ({
        subjects: [...state.subjects, { ...subject, id: Date.now().toString() }]
      })),
      
      updateSubject: (id, updates) => set((state) => ({
        subjects: state.subjects.map(subject => subject.id === id ? { ...subject, ...updates } : subject)
      })),
      
      deleteSubject: (id) => set((state) => ({
        subjects: state.subjects.filter(subject => subject.id !== id)
      })),
      
      // Task actions
      addTaskToGoal: (goalId, task) => set((state) => ({
        goals: state.goals.map(goal => 
          goal.id === goalId 
            ? { ...goal, tasks: [...goal.tasks, { ...task, id: Date.now().toString() }] }
            : goal
        )
      })),
      
      updateTask: (goalId, taskId, updates) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === goalId
            ? { ...goal, tasks: goal.tasks.map(task => task.id === taskId ? { ...task, ...updates } : task) }
            : goal
        )
      })),
      
      deleteTask: (goalId, taskId) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === goalId
            ? { ...goal, tasks: goal.tasks.filter(task => task.id !== taskId) }
            : goal
        )
      })),
      
      // Schedule task actions
      updateScheduleTask: (scheduleId, taskId, updates) => set((state) => ({
        schedules: state.schedules.map(schedule =>
          schedule.id === scheduleId
            ? { ...schedule, tasks: schedule.tasks.map(task => task.id === taskId ? { ...task, ...updates } : task) }
            : schedule
        )
      })),
      
      // Streak actions
      incrementStreak: () => set((state) => ({
        user: { ...state.user, streakDays: state.user.streakDays + 1 }
      })),
      
      resetStreak: () => set((state) => ({
        user: { ...state.user, streakDays: 0 }
      })),
      
      // Achievement actions
      earnAchievement: (id) => set((state) => ({
        achievements: state.achievements.map(ach =>
          ach.id === id ? { ...ach, earned: true, date: new Date() } : ach
        )
      })),
      
      // Get computed values
      getTodayTasks: () => {
        const state = get()
        const today = new Date().toDateString()
        return state.goals.flatMap(goal =>
          (goal.tasks || []).map(task => ({ ...task, goal: goal.subject }))
        ).slice(0, 5)
      },
      
      getOverallProgress: () => {
        const state = get()
        const totalHours = state.goals.reduce((sum, goal) => sum + goal.totalHours, 0)
        const completed = state.goals.reduce((sum, goal) => sum + goal.completedHours, 0)
        return totalHours > 0 ? Math.round((completed / totalHours) * 100) : 0
      },
      
      getSubjectProgress: (subject) => {
        const state = get()
        const goal = state.goals.find(g => g.subject === subject)
        return goal ? Math.round((goal.completedHours / goal.totalHours) * 100) : 0
      },
      
      getMotivationalQuote: () => {
        const quotes = [
          "The expert in anything was once a beginner. - Helen Hayes",
          "Success is no accident. It is hard work, perseverance, learning, studying, sacrifice and most of all, love of what you are doing.",
          "Your education is a dress rehearsal for a life that is yours to lead. - Nora Ephron",
          "The beautiful thing about learning is that no one can take it away from you. - B.B. King",
          "Education is not the filling of a pail, but the lighting of a fire. - William Butler Yeats",
          "Keep going. You've got this!",
          "Every moment is a fresh beginning.",
          "Don't watch the clock; do what it does. Keep going.",
        ]
        return quotes[Math.floor(Math.random() * quotes.length)]
      }
    }),
    {
      name: 'prep-ai-storage',
      version: 1,
      deserialize: (str) => JSON.parse(str, reviveDate),
    }
  )
)

export default useStore
