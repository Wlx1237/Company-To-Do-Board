<template>
  <div class="app-shell">
    <header class="app-header py-3 mb-3 shadow-sm">
      <div class="container d-flex justify-content-between align-items-center">
        <h1 class="h4 mb-0">Company To‑Do Board</h1>
        <div class="d-flex align-items-center gap-3">
          <span class="text-secondary small d-none d-md-inline">
            GMT+8 &middot; {{ nowFormatted }}
          </span>
          <button
            class="btn btn-sm btn-success ml-12"
            type="button"
            @click="openCreate"
          >
            + New Task
          </button>
        </div>
      </div>
    </header>

    <main class="flex-grow-1">
      <div class="container mb-4">
        <TaskBoard @edit-task="openEdit" />
      </div>

      <section class="company-news bg-white py-4">
        <div class="container">
          <CompanyNews />
        </div>
      </section>
    </main>

    <TaskFormModal
      v-if="showModal"
      :task="editingTask"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import TaskBoard from './components/TaskBoard.vue';
import TaskFormModal from './components/TaskFormModal.vue';
import CompanyNews from './components/CompanyNews.vue';

const showModal = ref(false);
const editingTask = ref(null);
const now = ref(new Date());
let timerId;

const nowFormatted = computed(() =>
  now.value.toLocaleString('en-SG', {
    timeZone: 'Asia/Singapore',
    hour12: false
  })
);

function openCreate() {
  editingTask.value = null;
  showModal.value = true;
}

function openEdit(task) {
  editingTask.value = task;
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
}

onMounted(() => {
  // 每秒更新一次时间，让头部显示的时间实时变化
  timerId = setInterval(() => {
    now.value = new Date();
  }, 1000);
});

onBeforeUnmount(() => {
  clearInterval(timerId);
});
</script>

