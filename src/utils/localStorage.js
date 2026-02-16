import localforage from 'localforage'

// Initialize localforage
localforage.config({
  name: 'nur-app',
  storeName: 'user_data',
})

export async function saveTrackerData(data) {
  try {
    await localforage.setItem('tracker', data)
    return true
  } catch (error) {
    console.error('Error saving tracker data:', error)
    return false
  }
}

export async function getTrackerData() {
  try {
    const data = await localforage.getItem('tracker')
    return data || {}
  } catch (error) {
    console.error('Error getting tracker data:', error)
    return {}
  }
}

export async function saveThemePreference(theme) {
  try {
    await localforage.setItem('theme', theme)
    return true
  } catch (error) {
    console.error('Error saving theme:', error)
    return false
  }
}

export async function getThemePreference() {
  try {
    const theme = await localforage.getItem('theme')
    return theme || 'light'
  } catch (error) {
    console.error('Error getting theme:', error)
    return 'light'
  }
}