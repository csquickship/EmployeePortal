<script setup lang="ts">
import { useUser } from "~/composables/useUser"; // Import the useUser hook

const user = useUser();

const features = [
  {
    title: "Employee Directory",
    description: "Browse and manage all employee records in one place",
    icon: "users",
  },
  {
    title: "Quick Search",
    description: "Find any employee instantly with powerful search",
    icon: "search",
  },
  {
    title: "Secure Access",
    description: "Role-based permissions keep your data safe",
    icon: "shield",
  },
  {
    title: "Real-time Updates",
    description: "Changes sync instantly across all devices",
    icon: "sync",
  },
];
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
  >
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Background Glow Effects -->
      <div
        class="absolute top-20 left-1/4 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
      ></div>

      <div class="relative max-w-6xl mx-auto px-6 py-20 text-center">
        <!-- Welcome Badge -->
        <div
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8"
        >
          <span
            class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"
          ></span>
          <span class="text-slate-300 text-sm"
            >Welcome back, {{ user?.email || "Guest" }}</span
          >
        </div>

        <!-- Main Heading -->
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6">
          Employee
          <span
            class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Portal
          </span>
        </h1>

        <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Streamline your workforce management with our modern, intuitive
          employee portal. Access records, manage teams, and stay organized.
        </p>

        <!-- CTA Buttons -->
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <NuxtLink
            to="/Employees"
            class="px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105"
          >
            View Employees
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="px-8 py-3 bg-slate-800 text-slate-300 font-semibold rounded-lg border border-slate-700 hover:border-emerald-500/50 hover:text-white transition-all duration-300"
          >
            Learn More
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="max-w-6xl mx-auto px-6 py-16">
      <h2 class="text-2xl md:text-3xl font-bold text-white text-center mb-12">
        Everything you need to manage your
        <span
          class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
          >team</span
        >
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="group p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-emerald-500/50 transition-all duration-300"
        >
          <!-- Icon -->
          <div
            class="w-12 h-12 mb-4 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow"
          >
            <!-- Users Icon -->
            <svg
              v-if="feature.icon === 'users'"
              class="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <!-- Search Icon -->
            <svg
              v-else-if="feature.icon === 'search'"
              class="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <!-- Shield Icon -->
            <svg
              v-else-if="feature.icon === 'shield'"
              class="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <!-- Sync Icon -->
            <svg
              v-else-if="feature.icon === 'sync'"
              class="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </div>

          <h3 class="text-lg font-semibold text-white mb-2">
            {{ feature.title }}
          </h3>
          <p class="text-slate-400 text-sm">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="max-w-6xl mx-auto px-6 py-16">
      <div
        class="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12"
      >
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div
              class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
            >
              500+
            </div>
            <div class="text-slate-400 mt-1">Employees</div>
          </div>
          <div>
            <div
              class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
            >
              50+
            </div>
            <div class="text-slate-400 mt-1">Departments</div>
          </div>
          <div>
            <div
              class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
            >
              99.9%
            </div>
            <div class="text-slate-400 mt-1">Uptime</div>
          </div>
          <div>
            <div
              class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
            >
              24/7
            </div>
            <div class="text-slate-400 mt-1">Support</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
