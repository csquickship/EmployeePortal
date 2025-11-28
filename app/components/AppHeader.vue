<script setup lang="ts">
import { ref, computed } from "vue";

const isOpen = ref(false);
const user = useUser();

const { logout } = useLogout();

const close = () => {
  isOpen.value = false;
};

const isLoggedIn = computed(() => {
  return !!user.value && !!user.value.email;
});

const handleLogout = async () => {
  await logout();
  close();
};
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-lg shadow-slate-900/10"
  >
    <nav class="mx-auto px-6 py-4 flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center gap-3">
        <div
          class="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>
        <h1 class="text-xl font-bold text-white tracking-tight">
          Employee<span class="text-emerald-400">Portal</span>
        </h1>
      </div>

      <!-- Mobile Toggle -->
      <button
        class="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
        @click="isOpen = !isOpen"
      >
        <svg
          v-if="!isOpen"
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <!-- Desktop Menu -->
      <ul class="hidden md:flex items-center gap-2">
        <template v-if="isLoggedIn">
          <li>
            <NuxtLink
              to="/"
              class="px-4 py-2 text-slate-300 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all"
            >
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/about"
              class="px-4 py-2 text-slate-300 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all"
            >
              About
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/Employees"
              class="px-4 py-2 text-slate-300 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all"
            >
              Employees
            </NuxtLink>
          </li>
          <li class="ml-2 pl-4 border-l border-slate-700">
            <div class="flex items-center gap-3">
              <div
                class="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white text-sm font-semibold"
              >
                {{ user?.email?.charAt(0).toUpperCase() }}
              </div>
              <span class="text-slate-300 text-sm">{{ user?.email }}</span>
            </div>
          </li>
          <li>
            <button
              @click="handleLogout"
              class="ml-2 px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-medium rounded-lg shadow-lg shadow-rose-500/25 transition-all hover:shadow-rose-500/40"
            >
              Logout
            </button>
          </li>
        </template>
        <template v-else>
          <li>
            <a
              href="#"
              class="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-medium rounded-lg shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40"
            >
              Login
            </a>
          </li>
        </template>
      </ul>
    </nav>

    <!-- Mobile Menu -->
    <transition name="slide">
      <ul
        v-if="isOpen"
        class="md:hidden bg-slate-800/95 backdrop-blur-lg border-t border-slate-700 flex flex-col p-4 space-y-2"
      >
        <template v-if="isLoggedIn">
          <li>
            <NuxtLink
              @click="close"
              to="/"
              class="block px-4 py-3 text-slate-300 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all"
            >
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              @click="close"
              to="/about"
              class="block px-4 py-3 text-slate-300 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all"
            >
              About
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              @click="close"
              to="/employees"
              class="block px-4 py-3 text-slate-300 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all"
            >
              Employees
            </NuxtLink>
          </li>
          <li class="px-4 py-3 flex items-center gap-3">
            <div
              class="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white text-sm font-semibold"
            >
              {{ user?.email?.charAt(0).toUpperCase() }}
            </div>
            <span class="text-slate-400 text-sm">{{ user?.email }}</span>
          </li>
          <li>
            <button
              @click="handleLogout"
              class="w-full px-4 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium rounded-lg"
            >
              Logout
            </button>
          </li>
        </template>
        <template v-else>
          <li>
            <a
              @click="close"
              href="#"
              class="block px-4 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium rounded-lg text-center"
            >
              Login
            </a>
          </li>
        </template>
      </ul>
    </transition>
  </header>
</template>

<style scoped>
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}
.slide-enter-active,
.slide-leave-active {
  transition: all 0.25s ease;
}
</style>
