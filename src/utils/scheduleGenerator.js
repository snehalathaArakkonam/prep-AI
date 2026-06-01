// Schedule Generation Utility
export const generateAISchedule = (goals, options = {}) => {
  const { dailyHours = 8, breakDuration = 5 } = options
  
  // Smart AI-like schedule generation
  const tasks = []
  let currentHour = 9 // Start at 9 AM
  let tasksToAdd = []
  
  // Sort goals by priority and difficulty
  const sortedGoals = [...goals].sort((a, b) => {
    const priorityMap = { High: 3, Medium: 2, Low: 1 }
    const difficultyMap = { Hard: 3, Medium: 2, Easy: 1 }
    
    const aScore = priorityMap[a.priority] * 2 + difficultyMap[a.difficulty]
    const bScore = priorityMap[b.priority] * 2 + difficultyMap[b.difficulty]
    return bScore - aScore
  })
  
  // Create tasks from goals
  sortedGoals.forEach(goal => {
    const hoursRemaining = goal.totalHours - goal.completedHours
    if (hoursRemaining > 0) {
      const taskDuration = Math.min(2, hoursRemaining) // Max 2 hours per session
      tasksToAdd.push({
        title: `${goal.subject} - Continue Learning`,
        subject: goal.subject,
        duration: taskDuration,
        goalId: goal.id,
        difficulty: goal.difficulty,
      })
    }
  })
  
  // Distribute tasks across the day
  tasksToAdd.forEach(task => {
    const hour = String(currentHour).padStart(2, '0')
    const minute = '00'
    
    tasks.push({
      id: `task-${Date.now()}-${Math.random()}`,
      title: task.title,
      subject: task.subject,
      duration: task.duration,
      time: `${hour}:${minute}`,
      completed: false,
      notes: `Study ${task.subject} for ${task.duration} hour(s)`,
    })
    
    currentHour += task.duration + (breakDuration / 60)
    
    if (currentHour >= 18) {
      currentHour = 9 // Reset if goes too late
    }
  })
  
  return tasks
}

// Regenerate with different options
export const regenerateSchedule = (goals, options = {}) => {
  const { focus = 'balanced', intensityLevel = 'medium' } = options
  
  let dailyHours = 8
  let breakDuration = 5
  
  if (intensityLevel === 'light') {
    dailyHours = 4
    breakDuration = 10
  } else if (intensityLevel === 'intensive') {
    dailyHours = 12
    breakDuration = 3
  }
  
  return generateAISchedule(goals, { dailyHours, breakDuration })
}

// Natural language schedule adjustment
export const adjustScheduleWithNaturalLanguage = (input, goals, currentSchedule) => {
  // Parse natural language like "Add 2 hours to Physics"
  const addMatch = input.match(/add\s+(\d+)\s+hours?\s+(?:to\s+)?(\w+)/i)
  const removeMatch = input.match(/remove\s+(\d+)\s+hours?\s+(?:from\s+)?(\w+)/i)
  const focusMatch = input.match(/focus\s+(?:on\s+)?(\w+)/i)
  
  let updatedSchedule = [...currentSchedule]
  
  if (addMatch) {
    const hours = parseInt(addMatch[1])
    const subject = addMatch[2]
    updatedSchedule.push({
      id: `task-${Date.now()}`,
      title: `${subject} - Additional Focus`,
      subject: subject,
      duration: hours,
      time: '18:00',
      completed: false,
    })
  }
  
  if (removeMatch) {
    const hours = parseInt(removeMatch[1])
    const subject = removeMatch[2]
    updatedSchedule = updatedSchedule.filter(task => 
      !(task.subject === subject && task.duration <= hours)
    )
  }
  
  if (focusMatch) {
    const subject = focusMatch[1]
    // Reorganize schedule to prioritize subject
    updatedSchedule.sort((a, b) => {
      if (a.subject === subject) return -1
      if (b.subject === subject) return 1
      return 0
    })
  }
  
  return updatedSchedule
}

// Get smart suggestions based on progress
export const getSmartSuggestions = (goals, sessions) => {
  const suggestions = []
  
  goals.forEach(goal => {
    const progress = (goal.completedHours / goal.totalHours) * 100
    const hoursLeft = goal.totalHours - goal.completedHours
    const daysTillDeadline = Math.ceil((goal.deadline - new Date()) / (1000 * 60 * 60 * 24))
    
    if (progress < 30 && daysTillDeadline < 20) {
      suggestions.push({
        id: `suggestion-${goal.id}`,
        type: 'warning',
        title: `You are falling behind in ${goal.subject}`,
        message: `Only ${progress.toFixed(0)}% complete with ${daysTillDeadline} days left`,
        action: 'Increase study hours',
        priority: 'high',
      })
    }
    
    if (progress > 70 && progress < 100) {
      suggestions.push({
        id: `suggestion-${goal.id}-2`,
        type: 'success',
        title: `Great progress in ${goal.subject}!`,
        message: `You're ${progress.toFixed(0)}% done! Keep it up!`,
        action: 'Continue with current pace',
        priority: 'low',
      })
    }
  })
  
  return suggestions
}

// Study tips based on subject
export const getStudyTips = (subject) => {
  const tips = {
    'Mathematics': [
      'Practice problems daily - mathematics is about repetition',
      'Focus on understanding concepts before memorizing formulas',
      'Work through examples step by step',
      'Review previous topics regularly to build on foundations',
    ],
    'Physics': [
      'Understand the "why" behind equations',
      'Draw diagrams and visualize problems',
      'Practice numerical problems regularly',
      'Connect theory to real-world applications',
    ],
    'Chemistry': [
      'Understand atomic structure and bonding concepts',
      'Practice chemical equations and balancing',
      'Use visual aids for organic structures',
      'Relate chemistry to everyday life',
    ],
    'Biology': [
      'Create mind maps of biological processes',
      'Use mnemonics for memorization',
      'Study diagrams thoroughly',
      'Understand relationships between different systems',
    ],
    'English': [
      'Read extensively in your subject area',
      'Write regularly and get feedback',
      'Analyze text structure and style',
      'Practice time management for exams',
    ],
  }
  
  return tips[subject] || [
    'Break topics into smaller chunks',
    'Take regular breaks during study sessions',
    'Teach the concept to someone else',
    'Create flashcards for key terms',
  ]
}

// Calculate streak and achievements
export const updateStreakAndAchievements = (user, sessions) => {
  const today = new Date().toDateString()
  const yesterday = new Date(Date.now() - 86400000).toDateString()
  
  const todaySession = sessions.some(s => new Date(s.date).toDateString() === today)
  const yesterdaySession = sessions.some(s => new Date(s.date).toDateString() === yesterday)
  
  let newStreak = user.streakDays
  
  if (todaySession) {
    if (yesterdaySession) {
      newStreak += 1
    } else {
      newStreak = 1
    }
  }
  
  return newStreak
}

// Format time
export const formatTime = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours > 0) {
    return `${hours}h ${mins}m`
  }
  return `${mins}m`
}

// Get study statistics
export const getStudyStats = (sessions) => {
  const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0)
  const totalHours = totalMinutes / 60
  const averageSession = sessions.length > 0 ? totalMinutes / sessions.length : 0
  
  const bySubject = {}
  sessions.forEach(session => {
    bySubject[session.subject] = (bySubject[session.subject] || 0) + session.duration
  })
  
  return {
    totalMinutes,
    totalHours: parseFloat(totalHours.toFixed(2)),
    averageSession: parseFloat(averageSession.toFixed(0)),
    bySubject,
    sessionCount: sessions.length,
  }
}

// Get weekly statistics
export const getWeeklyStats = (sessions) => {
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const weekSessions = sessions.filter(s => new Date(s.date) > weekAgo)
  
  const days = {}
  for (let i = 0; i < 7; i++) {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'short' })
    days[dateStr] = 0
  }
  
  weekSessions.forEach(session => {
    const dateStr = new Date(session.date).toLocaleDateString('en-US', { weekday: 'short' })
    days[dateStr] = (days[dateStr] || 0) + session.duration / 60
  })
  
  return Object.entries(days).map(([day, hours]) => ({
    day,
    hours: parseFloat(hours.toFixed(1)),
  }))
}
