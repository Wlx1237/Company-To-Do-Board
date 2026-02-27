<template>
  <section class="mb-4 task-column" :aria-label="ariaLabel">
    <div class="d-flex justify-content-between align-items-center mb-2">
      <h2 class="h5 mb-0">
        <span class="badge me-2" :class="`bg-${variant}`"></span>
        {{ title }}
      </h2>
      <span class="badge bg-light text-muted">{{ tasks.length }}</span>
    </div>

    <div class="row g-3">
      <div
        v-for="task in tasks"
        :key="task.id"
        class="col-12"
      >
        <TaskCard
          :task="task"
          :column-status="status"
          @edit-task="$emit('edit-task', $event)"
        />
      </div>

      <p v-if="!tasks.length" class="text-muted small mb-0">
        No tasks yet in this column.
      </p>
    </div>
  </section>
</template>

<script setup>
import TaskCard from './TaskCard.vue';

defineProps({
  title: { type: String, required: true },
  status: { type: String, required: true },
  variant: { type: String, default: 'secondary' },
  tasks: { type: Array, default: () => [] },
  ariaLabel: { type: String, default: '' }
});

defineEmits(['edit-task']);
</script>

