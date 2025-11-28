// /plugins/api.ts
export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase as string

    // base instance (no hooks)
    const instance = $fetch.create({
        baseURL: apiBase,
        credentials: 'include',
    })

    // single-flight refresh lock
    let refreshing: Promise<void> | null = null

    const refreshAccessToken = async () => {
        await $fetch('/auth/refresh', {
            baseURL: apiBase,
            method: 'POST',
            credentials: 'include',
        })
    }

    // REAL interceptor-style wrapper
    async function api<T = unknown>(
        request: RequestInfo,
        options: any = {}
    ): Promise<T> {
        try {
            // initial call
            return await instance<T>(request as any, options)
        } catch (err: any) {
            // if not 401, just bubble up
            if (err?.status !== 401) throw err

            // start refresh once; others await same promise
            if (!refreshing) {
                refreshing = refreshAccessToken().finally(() => {
                    refreshing = null
                })
            }

            try {
                await refreshing
            } catch {
                // refresh failed → logout + redirect
                const user = useUser()
                const token = useCookie('token')
                user.value = null
                token.value = null
                navigateTo('/signin')
                throw err
            }

            // retry original request ONCE after refresh
            return await instance<T>(request as any, options)
        }
    }

    return { provide: { api } }
})
