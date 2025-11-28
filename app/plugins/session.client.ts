// /plugins/session.client.ts
interface User { id: string; email: string }

export default defineNuxtPlugin(async () => {
    if (process.server) return
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase
    const user = useState<User | null>('user', () => null)

    try {
        const data = await $fetch<User>(`${apiBase}/auth/me`, {
            credentials: 'include',
        })
        user.value = data
    } catch {
        user.value = null
    }
})
