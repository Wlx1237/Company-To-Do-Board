import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

const STORAGE_KEY = 'vue-todo-assessment-tasks';

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref([]);
  const isLoaded = ref(false);
  const loading = ref(false);
  const error = ref(null);

  function nextId() {
    return tasks.value.length
      ? Math.max(...tasks.value.map((t) => t.id)) + 1
      : 1;
  }

  async function loadInitial() {
    if (isLoaded.value || loading.value) return;

    loading.value = true;
    error.value = null;

    // Try localStorage first for persistence
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        tasks.value = JSON.parse(stored);
        isLoaded.value = true;
        loading.value = false;
        return;
      } catch (e) {
        console.error('Failed to parse stored tasks', e);
      }
    }

    try {
      const res = await fetch('/data/tasks.json');
      if (!res.ok) throw new Error('Failed to load tasks.json');
      const json = await res.json();
      tasks.value = json.tasks ?? [];
      isLoaded.value = true;
    } catch (e) {
      console.error(e);
      error.value = 'Unable to load tasks from server.';
    } finally {
      loading.value = false;
    }
  }

  function addTask(payload) {
    const now = new Date().toISOString();
    tasks.value.push({
      id: nextId(),
      title: payload.title,
      description: payload.description,
      status: payload.status || 'todo',
      createdAt: now
    });
  }

  function updateTask(id, payload) {
    const idx = tasks.value.findIndex((t) => t.id === id);
    if (idx === -1) return;
    tasks.value[idx] = {
      ...tasks.value[idx],
      ...payload
    };
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id);
  }

  function moveToStatus(id, status) {
    updateTask(id, { status });
  }

  watch(
    tasks,
    (val) => {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
    },
    { deep: true }
  );

  return {
    tasks,
    isLoaded,
    loading,
    error,
    loadInitial,
    addTask,
    updateTask,
    removeTask,
    moveToStatus
  };
});

