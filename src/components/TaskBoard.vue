<template>
  <section aria-label="Task board">
    <div class="board-layout">
      <TaskColumn
        title="To‑Do"
        status="todo"
        variant="secondary"
        :tasks="todoTasks"
        aria-label="To do tasks"
        @edit-task="forwardEdit"
      />

      <TaskColumn
        title="In Progress"
        status="in-progress"
        variant="primary"
        :tasks="inProgressTasks"
        aria-label="In progress tasks"
        @edit-task="forwardEdit"
      />

      <TaskColumn
        title="Completed"
        status="done"
        variant="success"
        :tasks="doneTasks"
        aria-label="Completed tasks"
        @edit-task="forwardEdit"
      />
    </div>

    <div v-if="error" class="alert alert-danger mt-3" role="alert">
      {{ error }}
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useTaskStore } from '../stores/taskStore';
import TaskColumn from './TaskColumn.vue';

const emit = defineEmits(['edit-task']);

const taskStore = useTaskStore();
const { tasks, error } = storeToRefs(taskStore);

onMounted(() => {
  taskStore.loadInitial();
});

const todoTasks = computed(() => tasks.value.filter((t) => t.status === 'todo'));
const inProgressTasks = computed(() =>
  tasks.value.filter((t) => t.status === 'in-progress')
);
const doneTasks = computed(() => tasks.value.filter((t) => t.status === 'done'));

function forwardEdit(task) {
  emit('edit-task', task);
}
</script>

