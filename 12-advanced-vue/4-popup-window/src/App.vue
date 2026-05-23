<template>
  <main class="container">
    <h1>ToDo List (Popup)</h1>
    <Tasks />
  </main>
</template>

<script setup>
import Tasks from './components/Tasks.vue';
</script>

<style>
body { margin: 0; font-family: Arial, sans-serif; }

.header {
  background: #222;
  color: #999;
  padding: 15px 50px;
  font-size: 18px;
}

.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
}

h1 { font-weight: normal; margin-bottom: 30px; }
</style>
