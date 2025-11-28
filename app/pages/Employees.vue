<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useNuxtApp } from "#app";

// ---------------- TYPES -----------------
type Employee = {
  _id: string;
  name: string;
  email: string;
  age: number;
};

type EmployeeForm = {
  _id: string | null;
  name: string;
  email: string;
  age: number;
};

// ---------------- STATE -----------------
const employees = ref<Employee[]>([]);
const openAddModal = ref(false);
const isEdit = ref(false);
const { $api } = useNuxtApp();

const form = ref<EmployeeForm>({
  _id: null,
  name: "",
  email: "",
  age: 0,
});

// ---------------- GET EMPLOYEES -----------------
const getEmployee = async () => {
  try {
    const res = await $api<Employee[]>("http://localhost:4000/employees", {
      method: "GET",
      credentials: "include",
    });
    employees.value = res;
  } catch (err) {
    console.error("Failed to fetch:", err);
  }
};

// ------------------- Edit -------------------
const editEmployee = async (id: string) => {
  try {
    const result = await $api<Employee>(
      `http://localhost:4000/employees/findById?id=${id}`,
      { method: "GET", credentials: "include" }
    );
    form.value = { ...result };
    openAddModal.value = true;
    isEdit.value = true;
  } catch (error) {
    console.error("Failed to fetch employee by id:", error);
  }
};

// ---------- Delete Employee ----------
const deleteEmployee = async (id: string) => {
  try {
    await $api(`http://localhost:4000/employees/DeleteEmployee?id=${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    await getEmployee();
  } catch (error) {
    console.error("Failed to delete employee:", error);
  }
};

// ------------------- Submit -------------------
const submitForm = async () => {
  try {
    if (isEdit.value) {
      await updateEmployee();
    } else {
      await createEmployee();
    }
    await getEmployee();
    closeModal();
  } catch (err) {
    console.error("Failed:", err);
  }
};

const createEmployee = async () => {
  const payload = {
    name: form.value.name.trim(),
    email: form.value.email.trim(),
    age: Number(form.value.age),
  };
  await $api("http://localhost:4000/employees/Create", {
    method: "POST",
    body: payload,
    credentials: "include",
  });
};

const updateEmployee = async () => {
  if (!form.value._id) return console.error("Missing employee ID for update");
  const payload = {
    _id: form.value._id,
    name: form.value.name.trim(),
    email: form.value.email.trim(),
    age: Number(form.value.age),
  };
  await $api("http://localhost:4000/employees/Edit", {
    method: "POST",
    body: payload,
    credentials: "include",
  });
};

// ------------------- Close Modal -------------------
const closeModal = () => {
  openAddModal.value = false;
  isEdit.value = false;
  form.value = { _id: null, name: "", email: "", age: 0 };
};

onMounted(() => getEmployee());
</script>

<template>
  <section
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6"
  >
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-white">Employees</h1>
        <p class="text-slate-400 mt-1">Manage your team members</p>
      </div>
      <button class="add-btn" @click="openAddModal = true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Add Employee
      </button>
    </div>

    <div class="table-container">
      <table class="w-full text-left">
        <thead class="table-head">
          <tr>
            <th class="table-header">Name</th>
            <th class="table-header">Email</th>
            <th class="table-header">Age</th>
            <th class="table-header text-center">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-700/50">
          <tr v-for="emp in employees" :key="emp._id" class="table-row">
            <td class="py-4 px-6">
              <div class="flex items-center gap-3">
                <div class="avatar">
                  {{ emp.name?.charAt(0).toUpperCase() }}
                </div>
                <span class="text-white font-medium">{{ emp.name }}</span>
              </div>
            </td>
            <td class="py-4 px-6 text-slate-300">{{ emp.email }}</td>
            <td class="py-4 px-6 text-slate-300">{{ emp.age }}</td>
            <td class="py-4 px-6">
              <div class="flex justify-center gap-3">
                <button class="edit-btn" @click="editEmployee(emp._id)">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  Edit
                </button>
                <button class="delete-btn" @click="deleteEmployee(emp._id)">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  Delete
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="employees.length === 0">
            <td colspan="4" class="py-12 text-center">
              <div class="flex flex-col items-center gap-3">
                <div class="empty-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-8 w-8 text-slate-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <p class="text-slate-400">No employees found.</p>
                <button
                  @click="openAddModal = true"
                  class="text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  Add your first employee
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Teleport to="body">
      <transition name="fade">
        <div v-if="openAddModal" class="modal-overlay" @click.self="closeModal">
          <transition name="scale">
            <div v-if="openAddModal" class="modal-content">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-white">
                  {{ isEdit ? "Edit Employee" : "Add Employee" }}
                </h2>
                <button
                  @click="closeModal"
                  class="text-slate-400 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2"
                    >Name</label
                  >
                  <input
                    v-model="form.name"
                    type="text"
                    placeholder="Enter name"
                    class="input-field"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2"
                    >Email</label
                  >
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="Enter email"
                    class="input-field"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2"
                    >Age</label
                  >
                  <input
                    v-model="form.age"
                    type="number"
                    placeholder="Enter age"
                    class="input-field"
                  />
                </div>
              </div>
              <div class="flex justify-end gap-3 mt-6">
                <button class="cancel-btn" @click="closeModal">Cancel</button>
                <button class="submit-btn" @click="submitForm">
                  {{ isEdit ? "Update" : "Add Employee" }}
                </button>
              </div>
            </div>
          </transition>
        </div>
      </transition>
    </Teleport>
  </section>
</template>

<style lang="css">
@reference "tailwindcss";

.add-btn {
  @apply px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium rounded-lg transition-all duration-300 flex items-center gap-2;
  box-shadow: 0 10px 15px -3px rgb(16 185 129 / 0.25);
}
.add-btn:hover {
  @apply from-emerald-600 to-cyan-600;
}

.table-container {
  @apply overflow-x-auto rounded-xl border border-slate-700/50 shadow-xl;
  background: rgb(30 41 59 / 0.5);
  backdrop-filter: blur(4px);
}

.table-head {
  @apply border-b border-slate-600/50;
  background: rgb(51 65 85 / 0.5);
}

.table-header {
  @apply py-4 px-6 font-semibold text-emerald-400 uppercase text-sm tracking-wider;
}

.table-row {
  @apply transition-colors duration-200;
}
.table-row:hover {
  background: rgb(51 65 85 / 0.3);
}

.avatar {
  @apply w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-semibold shadow-lg;
  box-shadow: 0 10px 15px -3px rgb(16 185 129 / 0.2);
}

.edit-btn {
  @apply px-4 py-2 text-cyan-400 rounded-lg transition-all duration-200 flex items-center gap-2;
  background: rgb(6 182 212 / 0.2);
}
.edit-btn:hover {
  background: rgb(6 182 212 / 0.3);
}

.delete-btn {
  @apply px-4 py-2 text-rose-400 rounded-lg transition-all duration-200 flex items-center gap-2;
  background: rgb(244 63 94 / 0.2);
}
.delete-btn:hover {
  background: rgb(244 63 94 / 0.3);
}

.empty-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center;
  background: rgb(51 65 85 / 0.5);
}

.modal-overlay {
  @apply fixed inset-0 flex items-center justify-center z-50 p-4;
  background: rgb(0 0 0 / 0.6);
  backdrop-filter: blur(4px);
}

.modal-content {
  @apply p-6 rounded-2xl shadow-2xl w-full max-w-md;
  background: rgb(30 41 59);
  border: 1px solid rgb(51 65 85 / 0.5);
}

.input-field {
  @apply w-full px-4 py-3 rounded-lg text-white transition-all;
  background: rgb(51 65 85 / 0.5);
  border: 1px solid rgb(71 85 105 / 0.5);
}
.input-field::placeholder {
  @apply text-slate-400;
}
.input-field:focus {
  @apply outline-none ring-2 ring-emerald-500/50 border-emerald-500;
}

.cancel-btn {
  @apply px-5 py-2.5 text-slate-300 rounded-lg transition-all;
}
.cancel-btn:hover {
  @apply text-white;
  background: rgb(51 65 85 / 0.5);
}

.submit-btn {
  @apply px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium rounded-lg transition-all duration-300;
  box-shadow: 0 10px 15px -3px rgb(16 185 129 / 0.25);
}
.submit-btn:hover {
  @apply from-emerald-600 to-cyan-600;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}
.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
