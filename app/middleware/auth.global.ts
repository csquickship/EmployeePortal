export default defineNuxtRouteMiddleware(async (to) => {
    if (process.server) return

    const authReady = useAuthState()
    const user = useUser()
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase

    const path = to.path.toLowerCase()

    if (path === '/signin' || path === '/signup') {
        authReady.value = true
        return
    }

    if (user.value) {
        authReady.value = true
        return
    }

    try {
        const data = await $fetch(`${apiBase}/auth/me`, { credentials: "include" })
        user.value = data
        authReady.value = true
        return
    } catch { }

    try {
        await $fetch(`${apiBase}/auth/refresh`, { method: "POST", credentials: "include" })
        const data = await $fetch(`${apiBase}/auth/me`, { credentials: "include" })
        user.value = data
        authReady.value = true
        return
    } catch { }

    user.value = null
    authReady.value = true
    return navigateTo('/signin')
})
