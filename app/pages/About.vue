<script setup lang="ts">
const teamMembers = [
  { name: "Sarah Johnson", role: "CEO & Founder", avatar: "SJ" },
  { name: "Michael Chen", role: "CTO", avatar: "MC" },
  { name: "Emily Davis", role: "Head of HR", avatar: "ED" },
  { name: "James Wilson", role: "Lead Developer", avatar: "JW" },
];

const values = [
  {
    title: "Innovation",
    description:
      "We constantly push boundaries to deliver cutting-edge solutions",
    icon: "lightbulb",
  },
  {
    title: "Security",
    description: "Your data protection is our top priority at every level",
    icon: "shield",
  },
  {
    title: "Collaboration",
    description: "We believe in the power of teamwork and open communication",
    icon: "users",
  },
];
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
  >
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <div
        class="absolute top-10 right-1/4 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
      ></div>

      <div class="relative max-w-5xl mx-auto px-6 py-20 text-center">
        <span
          class="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-6"
        >
          About Us
        </span>

        <h1 class="text-4xl md:text-5xl font-bold text-white mb-6">
          Building the Future of
          <span
            class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Workforce Management
          </span>
        </h1>

        <p class="text-slate-400 text-lg max-w-2xl mx-auto">
          Employee Portal was founded with a simple mission: to make workforce
          management effortless, secure, and accessible for businesses of all
          sizes.
        </p>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="max-w-5xl mx-auto px-6 py-16">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">
            Our
            <span
              class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >Mission</span
            >
          </h2>
          <p class="text-slate-400 mb-4">
            We empower organizations to streamline their HR processes through
            intuitive technology. Our platform brings together employee
            management, real-time updates, and robust security in one seamless
            experience.
          </p>
          <p class="text-slate-400">
            Since our founding, we've helped hundreds of companies transform how
            they manage their most valuable asset - their people.
          </p>
        </div>

        <div
          class="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8"
        >
          <div class="grid grid-cols-2 gap-6 text-center">
            <div>
              <div
                class="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >
                2020
              </div>
              <div class="text-slate-400 text-sm mt-1">Founded</div>
            </div>
            <div>
              <div
                class="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >
                500+
              </div>
              <div class="text-slate-400 text-sm mt-1">Companies</div>
            </div>
            <div>
              <div
                class="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >
                50K+
              </div>
              <div class="text-slate-400 text-sm mt-1">Users</div>
            </div>
            <div>
              <div
                class="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >
                99.9%
              </div>
              <div class="text-slate-400 text-sm mt-1">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="max-w-5xl mx-auto px-6 py-16">
      <h2 class="text-2xl md:text-3xl font-bold text-white text-center mb-12">
        Our Core
        <span
          class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
          >Values</span
        >
      </h2>

      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="value in values"
          :key="value.title"
          class="group p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-emerald-500/50 transition-all duration-300"
        >
          <div
            class="w-12 h-12 mb-4 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow"
          >
            <!-- Lightbulb Icon -->
            <svg
              v-if="value.icon === 'lightbulb'"
              class="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <!-- Shield Icon -->
            <svg
              v-else-if="value.icon === 'shield'"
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
            <!-- Users Icon -->
            <svg
              v-else-if="value.icon === 'users'"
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
          </div>
          <h3 class="text-lg font-semibold text-white mb-2">
            {{ value.title }}
          </h3>
          <p class="text-slate-400 text-sm">{{ value.description }}</p>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="max-w-5xl mx-auto px-6 py-16">
      <h2 class="text-2xl md:text-3xl font-bold text-white text-center mb-12">
        Meet Our
        <span
          class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
          >Team</span
        >
      </h2>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div
          v-for="member in teamMembers"
          :key="member.name"
          class="group text-center"
        >
          <div
            class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 group-hover:scale-105 transition-all duration-300"
          >
            {{ member.avatar }}
          </div>
          <h3 class="text-white font-semibold">{{ member.name }}</h3>
          <p class="text-slate-400 text-sm">{{ member.role }}</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="max-w-5xl mx-auto px-6 py-16">
      <div
        class="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 rounded-2xl p-8 md:p-12 text-center"
      >
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">
          Ready to Get Started?
        </h2>
        <p class="text-slate-400 mb-8 max-w-xl mx-auto">
          Join hundreds of companies already using Employee Portal to streamline
          their workforce management.
        </p>
        <NuxtLink
          to="/Employees"
          class="inline-block px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105"
        >
          Explore Employees
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
