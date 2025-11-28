export const useLogout = () => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;
  const user = useUser();
  const token = useCookie("token");

  const logout = async () => {
    try {
      await $fetch(`${apiBase}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {}

    // frontend state reset
    user.value = null;
    token.value = null;

    return navigateTo("/signin");
  };

  return { logout };
};
