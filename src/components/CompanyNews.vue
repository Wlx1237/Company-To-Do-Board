<template>
  <section aria-label="Company news">
    <h2 class="h5 mb-3 text-uppercase text-muted small">Company News</h2>
    <div class="row g-3">
      <div
        v-for="item in news"
        :key="item.id"
        class="col-12 col-md-6 col-lg-4"
      >
        <article class="card h-100 border-0 bg-light">
          <div class="card-body">
            <h3 class="h6 card-title">{{ item.title }}</h3>
            <p class="card-text small text-muted">
              {{ item.body }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const news = ref([]);

onMounted(async () => {
  try {
    const res = await fetch('/data/news.json');
    if (!res.ok) throw new Error('Failed to load news');
    const json = await res.json();
    news.value = json.news ?? [];
  } catch (e) {
    console.error(e);
    news.value = [
      {
        id: 1,
        title: 'Welcome to the Company To‑Do Board',
        body: 'Use this board to keep track of your work across To‑Do, In Progress and Completed columns.'
      }
    ];
  }
});
</script>

