<template>
    <div v-if="isLoading" class="loader">Syncing...</div>

    <div class="input-row">
        <input v-model="newTaskText" @keyup.enter="addTask" placeholder="New Task" :disabled="isLoading" />
        <button @click="addTask" class="add-btn" :disabled="isLoading">Add</button>
    </div>

    <div class="list">
        <div v-for="task in tasks" :key="task.id" class="item">
            <div class="item-content">
                <input type="checkbox" :checked="task.completed" @change="toggleTask(task)" :disabled="isLoading" />
                <span class="task-text" @click="openPopup(task)" :class="{ 'done-text': task.completed }">
                    {{ task.title }}
                </span>
            </div>
            <button @click="removeTask(task.id)" class="del-btn" :disabled="isLoading">🗑</button>
        </div>
    </div>

    <Popup :show="!!selectedTask" @close="selectedTask = null">
    <div v-if="selectedTask">
        <h3>Task details</h3>
        <p><strong>Text:</strong> {{ selectedTask.title }}</p>
        <p><strong>Status:</strong> {{ selectedTask.completed ? 'Ended' : 'Processed' }}</p>
    </div>
    </Popup>
</template>

<script setup>
    import { ref, onMounted } from 'vue';
    import Popup from './Popup.vue';

    const API_URL = 'https://jsonplaceholder.typicode.com/todos';
    const tasks = ref([]);
    const newTaskText = ref('');
    const isLoading = ref(false);
    const selectedTask = ref(null);

    onMounted(async () => {
      isLoading.value = true;
      const res = await fetch(`${API_URL}?userId=1`);
      tasks.value = await res.json();
      isLoading.value = false;
    });

    const addTask = async () => {
      if (!newTaskText.value.trim()) return;
      isLoading.value = true;
      const res = await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify({ title: newTaskText.value, completed: false, userId: 1 }),
        headers: { 'Content-type': 'application/json' }
      });
      if (res.ok) {
        tasks.value.unshift(await res.json());
        newTaskText.value = '';
      }
      isLoading.value = false;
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

    const removeTask = async (id) => {
      isLoading.value = true;
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) tasks.value = tasks.value.filter(t => t.id !== id);
      isLoading.value = false;
    };

    const openPopup = (task) => { selectedTask.value = task; };
</script>

<style scoped src="./components.css" />
