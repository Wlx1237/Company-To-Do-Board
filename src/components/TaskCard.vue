<template>
  <article class="card task-card h-100 shadow-sm bg-white p20">
    <div class="card-body d-flex flex-column">
      <div class="task-image-placeholder mb-3" role="img" aria-label="Task image placeholder"></div>

      <h3 class="h6 card-title">{{ task.title }}</h3>
      <p class="card-text small text-muted flex-grow-1">
        {{ task.description }}
      </p>

      <p class="small text-secondary mb-2">
        Created:
        {{ formattedCreated }}
      </p>

      <div class="d-flex justify-content-between align-items-center gap-2 mt-2">
        <div class="btn-group btn-group-sm" role="group">
          <button
            v-if="task.status === 'todo'"
            type="button"
            class="btn btn-primary mt10"
            @click="startTask"
          >
            Start
          </button>
          <button
            v-else-if="task.status === 'in-progress'"
            type="button"
            class="btn btn-success mt10"
            @click="completeTask"
          >
          In Progress
          </button>
          <button
            v-else
            type="button"
            class="btn btn-outline-secondary mt10"
            @click="reopenTask"
          >
            Reopen
          </button>
          <button
            type="button"
            class="btn btn-outline-primary ml-12"
            @click="editTask"
          >
            Edit
          </button>
        </div>

        <button
          type="button"
          class="btn btn-sm btn-danger"
          @click="deleteTask"
        >
          Remove
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import { useTaskStore } from '../stores/taskStore';

const props = defineProps({
  task: { type: Object, required: true },
  columnStatus: { type: String, required: true }
});

const emit = defineEmits(['edit-task']);

const store = useTaskStore();

const formattedCreated = computed(() =>
  new Date(props.task.createdAt).toLocaleString('en-SG', {
    timeZone: 'Asia/Singapore',
    hour12: false
  })
);

function startTask() {
  store.moveToStatus(props.task.id, 'in-progress');
}

function completeTask() {
  store.moveToStatus(props.task.id, 'done');
}

function reopenTask() {
  store.moveToStatus(props.task.id, 'todo');
}

function editTask() {
  emit('edit-task', props.task);
}

function deleteTask() {
  if (confirm('Delete this task?')) {
    store.removeTask(props.task.id);
  }
}
</script>

