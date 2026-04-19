import { useEffect, useState } from "react"
import {
  clearCurrentSession,
  getCurrentSession,
  loginAccount,
  registerAccount,
  saveCurrentSession,
  updateUserProfile,
} from "../services/api"

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getCurrentSession()
      .then((session) => {
        if (active && session) {
          setUser(session.user)
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  async function register(payload) {
    return registerAccount(payload)
  }

  async function login(credentials) {
    const session = await loginAccount(credentials)
    await saveCurrentSession(session)
    setUser(session.user)
    return session
  }

  async function logout() {
    await clearCurrentSession()
    setUser(null)
  }

  async function updateProfile(payload) {
    const session = await updateUserProfile(user.id, payload)
    await saveCurrentSession(session)
    setUser(session.user)
    return session.user
  }

  return {
    user,
    loading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
    updateProfile,
  }
}
