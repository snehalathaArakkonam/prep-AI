// Browser notification utility
export const sendNotification = (title, options = {}) => {
  if ('Notification' in window) {
    // Request permission if not granted
    const notificationOptions = {
      icon: 'https://api.dicebear.com/7.x/avataaars/svg?seed=prep-ai',
      ...options,
    }

    if (Notification.permission === 'granted') {
      new Notification(title, notificationOptions)
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification(title, notificationOptions)
        }
      })
    }
  }
}

// Sound notification
export const playNotificationSound = () => {
  try {
    // Using Web Audio API for a beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 800
    oscillator.type = 'sine'
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  } catch (error) {
    console.error('Could not play notification sound:', error)
  }
}

// Request notification permission
export const requestNotificationPermission = async () => {
  if ('Notification' in window && Notification.permission === 'default') {
    return await Notification.requestPermission()
  }
  return Notification.permission
}

// Schedule reminder
export const scheduleReminder = (message, delayMinutes, callback) => {
  const timeoutId = setTimeout(() => {
    sendNotification('PREP-AI Reminder', {
      body: message,
      tag: 'prep-ai-reminder',
    })
    playNotificationSound()
    if (callback) callback()
  }, delayMinutes * 60 * 1000)
  
  return timeoutId
}

// Check if a reminder should be sent
export const shouldSendReminder = (lastReminderTime, intervalMinutes) => {
  if (!lastReminderTime) return true
  const timeSinceLastReminder = (Date.now() - lastReminderTime) / (1000 * 60)
  return timeSinceLastReminder >= intervalMinutes
}
