<template>
    <div v-if="isLoading" class="loader">Синхронизация...</div>

    <div class="list">
        <div v-for="task in tasks" :key="task.id" class="item">
            <div class="item-content">
                <input type="checkbox" :checked="task.completed" @change="toggleTask(task)" :disabled="isLoading" />
                <span class="task-text" @click="openDetails(task)">{{ task.title }}</span>
            </div>
            <button @click="prepareDelete(task)" class="del-btn" :disabled="isLoading">🗑</button>
        </div>
    </div>

    <Popup :show="!!taskForDetails" @close="taskForDetails = null">
    <div v-if="taskForDetails">
        <h3>Task details</h3>
        <p><strong>ID:</strong> {{ taskForDetails.id }}</p>
        <p><strong>Text:</strong> {{ taskForDetails.title }}</p>
    </div>
    </Popup>

    <Popup :show="!!taskToDelete" @close="taskToDelete = null">
    <div v-if="taskToDelete" class="confirm-container">
        <div class="warning-icon">!</div>

        <h2>Delete?</h2>
        <p class="confirm-text">Please ensure and then confirm!</p>

        <div class="confirm-actions">
            <button class="btn-cancel" @click="taskToDelete = null">No, cancel!</button>
            <button class="btn-confirm" @click="handleConfirmDelete">Yes, delete it!</button>
        </div>
    </div>
    </Popup>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Popup from './Popup.vue';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';
const tasks = ref([]);
const isLoading = ref(false);

const taskForDetails = ref(null);
const taskToDelete = ref(null);

onMounted(async () => {
  isLoading.value = true;
  const res = await fetch(`${API_URL}?userId=1`);
  tasks.value = await res.json();
  isLoading.value = false;
});

const openDetails = (task) => { taskForDetails.value = task; };

const prepareDelete = (task) => {
  taskToDelete.value = task;
};

const handleConfirmDelete = async () => {
  const task = taskToDelete.value;
  if (!task) return;

  isLoading.value = true;
  taskToDelete.value = null;

  try {
    const res = await fetch(`${API_URL}/${task.id}`, { method: 'DELETE' });
    if (res.ok) {
      tasks.value = tasks.value.filter(t => t.id !== task.id);
    }
  } catch (e) {
    alert('Error while deleting');
  } finally {
    isLoading.value = false;
  }
};

const toggleTask = async (task) => {
  isLoading.value = true;
  const res = await fetch(`${API_URL}/${task.id}`, {
    method: 'PATCH',
    body: JSON.stringify({ completed: !task.completed }),
    headers: { 'Content-type': 'application/json' }
  });
  if (res.ok) task.completed = !task.completed;
  isLoading.value = false;
};
</script>

<style scoped src="./components.css" />
