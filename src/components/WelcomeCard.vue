<script setup>
defineProps({
  title: String,
  message: String
})
</script>

<template>
  <div class="card">
    <h2>{{ title }}</h2>
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
  margin-top: 20px;
}
</style>