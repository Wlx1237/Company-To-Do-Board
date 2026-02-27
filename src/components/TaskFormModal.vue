<template>
  <div
    class="modal-overlay"
    role="dialog"
    aria-modal="true"
    @click.self="$emit('close')"
  >
    <div class="modal-dialog modal-lg modal-dialog-centered">
      <div class="modal-content task-form-modal p20 pl">
        <form @submit.prevent="onSubmit">
          <div class="modal-header border-0 pb-0">
            <div>
              <h2 class="modal-title h5 mb-1">
                {{ task ? 'Edit Task' : 'Create New Task' }}
              </h2>
              <p class="text-muted small mb-0">
                Fill in the details below to keep your board up to date.
              </p>
            </div>
            <button
              type="button"
              class="btn-close pab"
              aria-label="Close"
              @click="$emit('close')"
            >x</button>
          </div>

          <div class="modal-body pt-3">
            <div class="row g-3">
              <div class="col-12 mt10">
                <label for="title" class="form-label fw-semibold small text-uppercase text-muted">
                  Title:
                </label>
                <input
                  id="title"
                  v-model="localTask.title"
                  type="text"
                  class="form-control"
                  placeholder="e.g. Prepare sprint review slides"
                  required
                />
              </div>

              <div class="col-12 mt10">
                <label for="description" class="form-label fw-semibold small text-uppercase text-muted">
                  Description:
                </label>
                <textarea
                  id="description"
                  v-model="localTask.description"
                  rows="3"
                  class="form-control"
                  placeholder="Add more context so your teammates know what this task is about."
                  required
                ></textarea>
              </div>

              <div class="col-12 mt10 col-md-6">
                <label for="status" class="form-label fw-semibold small text-uppercase text-muted">
                  Status:
                </label>
                <select
                  id="status"
                  v-model="localTask.status"
                  class="form-select"
                >
                  <option value="todo">To‑Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Completed</option>
                </select>
              </div>
            </div>
          </div>

          <div class="modal-footer border-0 pt-2">
            <button type="button" class="btn btn-outline-secondary" @click="$emit('close')">
              Cancel
            </button>
            <button type="submit" class="btn btn-success">
              {{ task ? 'Save Changes' : 'Add Task' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watchEffect } from 'vue';
import { useTaskStore } from '../stores/taskStore';

const props = defineProps({
  task: { type: Object, default: null }
});

const emit = defineEmits(['close']);

const store = useTaskStore();

const localTask = reactive({
  title: '',
  description: '',
  status: 'todo'
});

watchEffect(() => {
  if (props.task) {
    localTask.title = props.task.title;
    localTask.description = props.task.description;
    localTask.status = props.task.status;
  } else {
    localTask.title = '';
    localTask.description = '';
    localTask.status = 'todo';
  }
});

function onSubmit() {
  if (props.task) {
    store.updateTask(props.task.id, {
      title: localTask.title,
      description: localTask.description,
      status: localTask.status
    });
  } else {
    store.addTask({
      title: localTask.title,
      description: localTask.description,
      status: localTask.status
    });
  }
  emit('close');
}
</script>

