<template>
    <div class="container">
        <h1>ToDo List (API MODE)</h1>

        <div v-if="isLoading" class="loader">Syncing with server...</div>

        <div class="input-row">
            <input 
            v-model="newTaskText" 
            @keyup.enter="addTask" 
            placeholder="New Task" 
            :disabled="isLoading"
            />
            <button @click="addTask" class="add-btn" :disabled="isLoading">Add</button>
        </div>

        <div class="list">
            <div v-for="task in tasks" :key="task.id" class="item">
                <div class="item-content">
                    <input 
                    type="checkbox" 
                    :checked="task.completed" 
                    @change="toggleTask(task)"
                    :disabled="isLoading"
                    />
                    <span :class="{ 'done-text': task.completed }">{{ task.title }}</span>
                </div>
                <button @click="removeTask(task.id)" class="del-btn" :disabled="isLoading">🗑</button>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue';

    const API_URL = 'https://jsonplaceholder.typicode.com/todos';
    const USER_ID = 1;

    const tasks = ref([]);
    const newTaskText = ref('');
    const isLoading = ref(false);

    onMounted(async () => {
      isLoading.value = true;
      try {
        const response = await fetch(`${API_URL}?userId=${USER_ID}`);
        tasks.value = await response.json();
      } catch (e) {
        alert('Ошибка при загрузке данных');
      } finally {
        isLoading.value = false;
      }
    });

    const addTask = async () => {
      if (!newTaskText.value.trim()) return;

      isLoading.value = true;
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          body: JSON.stringify({
            title: newTaskText.value,
            completed: false,
            userId: USER_ID
          }),
          headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });

        if (response.ok) {
          const createdTask = await response.json();
          tasks.value.unshift(createdTask); 
          newTaskText.value = '';
        }
      } catch (e) {
        alert("Cannot delete task");
      } finally {
        isLoading.value = false;
      }
    };

    const toggleTask = async (task) => {
      isLoading.value = true;
      try {
        const response = await fetch(`${API_URL}/${task.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: !task.completed }),
          headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });

        if (response.ok) {
          task.completed = !task.completed;
        }
      } catch (e) {
        alert("Cannot update status");
      } finally {
        isLoading.value = false;
      }
    };

    const removeTask = async (id) => {
      isLoading.value = true;
      try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            tasks.value = tasks.value.filter(t => t.id !== id);
        }
      } catch (e) {
        alert("Cannot delete task");
      } finally {
        isLoading.value = false;
      }
    };
</script>

<style scoped src="./components.css"></style>
