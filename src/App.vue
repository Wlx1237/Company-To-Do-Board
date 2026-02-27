<template>
  <div class="app-shell">
    <header class="app-header py-3 mb-3 shadow-sm">
      <div class="container d-flex justify-content-between align-items-center">
        <h1 class="h4 mb-0">Company To‑Do Board</h1>
        <div class="d-flex align-items-center gap-3">
         <span class="text-secondary small d-none d-md-inline time-display">
  GMT+8 · {{ nowText }}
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
import { ref, onMounted, onBeforeUnmount } from 'vue';
import TaskBoard from './components/TaskBoard.vue';
import TaskFormModal from './components/TaskFormModal.vue';
import CompanyNews from './components/CompanyNews.vue';

const showModal = ref(false);
const editingTask = ref(null);

// 页面上显示的时间文本：始终是 YYYY-MM-DD HH:mm:ss
const nowText = ref('');
let timerId = null;

function pad2(n) {
  return String(n).padStart(2, '0');
}

// 只用这个函数格式化时间，不调用任何 locale API
function formatTime(d) {
  const y = d.getFullYear();
  const m = pad2(d.getMonth() + 1);
  const day = pad2(d.getDate());
  const hh = pad2(d.getHours());
  const mm = pad2(d.getMinutes());
  const ss = pad2(d.getSeconds());
  return `${y}-${m}-${day} ${hh}:${mm}:${ss}`;
}

function tick() {
  const now = new Date();
  nowText.value = formatTime(now);
}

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
  tick();                     // 先渲染一次
  timerId = setInterval(tick, 1000); // 每秒更新
});

onBeforeUnmount(() => {
  if (timerId) clearInterval(timerId);
});
</script>
